
from pathlib import Path

from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

# Find the backend folder
BASE_DIR = Path(__file__).resolve().parent

# Create data folder if it does not exist
DATA_DIR = BASE_DIR / "data"
DATA_DIR.mkdir(exist_ok=True)

# Database location
DATABASE_URL = f"sqlite:///{DATA_DIR / 'farmpool.db'}"

# Connect to SQLite
engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False}
)

# Create database sessions
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

# Base class for database tables
Base = declarative_base()


# Database connection function
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
