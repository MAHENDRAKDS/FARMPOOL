from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from database import Base, engine, get_db
from schemas import (
    EquipmentCreate,
    EquipmentResponse,
    StorageCreate,
    StorageResponse,
    BookingCreate,
    BookingResponse
)
import models

app = FastAPI(
    title="FARMPOOL API",
    description="Agricultural Resource Sharing Platform",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://192.168.0.135:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)


@app.get("/")
def home():
    return {
        "message": "Welcome to FARMPOOL Backend!",
        "status": "Running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "message": "FARMPOOL server is working"
    }


# GET ALL EQUIPMENT
@app.get("/api/equipment")
def get_equipment(db: Session = Depends(get_db)):
    equipment = db.query(models.Equipment).all()
    return equipment


# ADD EQUIPMENT
@app.post("/api/equipment", response_model=EquipmentResponse)
def add_equipment(
    equipment: EquipmentCreate,
    db: Session = Depends(get_db)
):
    new_equipment = models.Equipment(**equipment.model_dump())

    db.add(new_equipment)
    db.commit()
    db.refresh(new_equipment)

    return new_equipment

@app.patch("/api/equipment/{equipment_id}/availability", response_model=EquipmentResponse)
def update_equipment_availability(
    equipment_id: int,
    available: bool,
    db: Session = Depends(get_db)
):
    equipment = db.query(models.Equipment).filter(
        models.Equipment.id == equipment_id
    ).first()

    if not equipment:
        raise HTTPException(status_code=404, detail="Equipment not found")

    equipment.available = available

    db.commit()
    db.refresh(equipment)

    return equipment


# TEMPORARY: CLEAN TEST EQUIPMENT
@app.delete("/api/equipment/cleanup")
def cleanup_test_equipment(db: Session = Depends(get_db)):
    db.query(models.Equipment).filter(
        models.Equipment.name == "string"
    ).delete()

    db.query(models.Equipment).filter(
        models.Equipment.name == "Mahindra Tractor",
        models.Equipment.id != 3
    ).delete()

    db.commit()

    return {"message": "Test duplicates removed"}

from schemas import StorageCreate, StorageResponse


# GET ALL STORAGE FACILITIES
@app.get("/api/storage")
def get_storage(db: Session = Depends(get_db)):
    storage = db.query(models.Storage).all()
    return storage


# ADD NEW STORAGE FACILITY
@app.post("/api/storage", response_model=StorageResponse)
def add_storage(
    storage: StorageCreate,
    db: Session = Depends(get_db)
):
    new_storage = models.Storage(**storage.model_dump())

    db.add(new_storage)
    db.commit()
    db.refresh(new_storage)

    return new_storage

# CREATE BOOKING
@app.post("/api/bookings", response_model=BookingResponse)
def create_booking(
    booking: BookingCreate,
    db: Session = Depends(get_db)
):
    if booking.resource_type not in ["equipment", "storage"]:
        from fastapi import HTTPException
        raise HTTPException(
            status_code=400,
            detail="Resource type must be equipment or storage"
        )

    if booking.resource_type == "equipment":
        resource = db.query(models.Equipment).filter(
            models.Equipment.id == booking.resource_id
        ).first()
    else:
        resource = db.query(models.Storage).filter(
            models.Storage.id == booking.resource_id
        ).first()

    if not resource:
        from fastapi import HTTPException
        raise HTTPException(
            status_code=404,
            detail="Resource not found"
        )

    if not resource.available:
        from fastapi import HTTPException
        raise HTTPException(
            status_code=400,
            detail="Resource is not available"
        )

    new_booking = models.Booking(
        resource_type=booking.resource_type,
        resource_id=booking.resource_id,
        farmer_name=booking.farmer_name,
        requested_days=booking.requested_days
    )

    db.add(new_booking)
    db.commit()
    db.refresh(new_booking)

    return new_booking


# GET ALL BOOKINGS
@app.get("/api/bookings")
def get_bookings(db: Session = Depends(get_db)):
    return db.query(models.Booking).all()

# TEMPORARY: REMOVE DUPLICATE TEST BOOKINGS
@app.delete("/api/bookings/cleanup")
def cleanup_bookings(db: Session = Depends(get_db)):
    bookings = db.query(models.Booking).order_by(
        models.Booking.id.asc()
    ).all()

    seen = set()

    for booking in bookings:
        key = (
            booking.resource_type,
            booking.resource_id,
            booking.farmer_name,
            booking.requested_days
        )

        if key in seen:
            db.delete(booking)
        else:
            seen.add(key)

    db.commit()

    return {"message": "Duplicate bookings removed"}



# APPROVE OR REJECT BOOKING
@app.patch("/api/bookings/{booking_id}")
def update_booking(
    booking_id: int,
    status: str,
    db: Session = Depends(get_db)
):
    booking = db.query(models.Booking).filter(
        models.Booking.id == booking_id
    ).first()

    if not booking:
        raise HTTPException(
            status_code=404,
            detail="Booking not found"
        )

    if status not in ["Approved", "Rejected"]:
        raise HTTPException(
            status_code=400,
            detail="Status must be Approved or Rejected"
        )

    if booking.status != "Pending":
        raise HTTPException(
            status_code=400,
            detail="Booking has already been processed"
        )

    booking.status = status
    db.commit()
    db.refresh(booking)

    return {
        "message": "Booking updated successfully",
        "booking_id": booking.id,
        "status": booking.status
    }
# EQUIPMENT MATCHING API
@app.get("/api/match/equipment")
def match_equipment(
    location: str,
    category: str = None,
    db: Session = Depends(get_db)
):
    query = db.query(models.Equipment).filter(
        models.Equipment.available == True
    )

    query = query.filter(
        models.Equipment.location.ilike(f"%{location}%")
    )

    if category:
        query = query.filter(
            models.Equipment.category.ilike(f"%{category}%")
        )

    return query.all()
# STORAGE MATCHING API
@app.get("/api/match/storage")
def match_storage(
    location: str,
    crop_type: str = None,
    db: Session = Depends(get_db)
):
    query = db.query(models.Storage).filter(
        models.Storage.available == True
    )

    query = query.filter(
        models.Storage.location.ilike(f"%{location}%")
    )

    if crop_type:
        query = query.filter(
            models.Storage.crop_type.ilike(f"%{crop_type}%")
        )

    return query.all()