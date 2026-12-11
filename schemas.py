
from pydantic import BaseModel, ConfigDict


# EQUIPMENT SCHEMAS
class EquipmentCreate(BaseModel):
    name: str
    category: str
    location: str
    latitude: float | None = None
    longitude: float | None = None
    price_per_day: float


class EquipmentResponse(BaseModel):
    id: int
    name: str
    category: str
    location: str
    latitude: float | None = None
    longitude: float | None = None
    price_per_day: float
    available: bool

    model_config = ConfigDict(from_attributes=True)


# STORAGE SCHEMAS
class StorageCreate(BaseModel):
    name: str
    storage_type: str
    location: str
    latitude: float | None = None
    longitude: float | None = None
    capacity: float
    price_per_unit: float
    crop_type: str


class StorageResponse(BaseModel):
    id: int
    name: str
    storage_type: str
    location: str
    latitude: float | None = None
    longitude: float | None = None
    capacity: float
    price_per_unit: float
    crop_type: str
    available: bool

    model_config = ConfigDict(from_attributes=True)


# BOOKING SCHEMAS
class BookingCreate(BaseModel):
    resource_type: str
    resource_id: int
    farmer_name: str
    requested_days: int


class BookingResponse(BaseModel):
    id: int
    resource_type: str
    resource_id: int
    farmer_name: str
    requested_days: int
    status: str

    model_config = ConfigDict(from_attributes=True)
