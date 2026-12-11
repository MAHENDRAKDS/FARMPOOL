
from sqlalchemy import Column, Integer, String, Float, Boolean
from database import Base


# TABLE 1: Equipment
class Equipment(Base):
    __tablename__ = "equipment"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    category = Column(String, nullable=False)
    location = Column(String, nullable=False)
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)
    price_per_day = Column(Float, nullable=False)
    available = Column(Boolean, default=True)


# TABLE 2: Storage
class Storage(Base):
    __tablename__ = "storage"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    storage_type = Column(String, nullable=False)
    location = Column(String, nullable=False)
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)
    capacity = Column(Float, nullable=False)
    price_per_unit = Column(Float, nullable=False)
    crop_type = Column(String, nullable=False)
    available = Column(Boolean, default=True)


# TABLE 3: Booking
class Booking(Base):
    __tablename__ = "bookings"

    id = Column(Integer, primary_key=True, index=True)
    resource_type = Column(String, nullable=False)
    resource_id = Column(Integer, nullable=False)
    farmer_name = Column(String, nullable=False)
    requested_days = Column(Integer, nullable=False)
    status = Column(String, default="Pending")
