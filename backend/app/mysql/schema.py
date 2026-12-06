from pydantic import BaseModel
from datetime import datetime

# Validation objects for database
# Database needs an object with superclass BaseModel and specified attributes as allowed attributes.

class InputValUser(BaseModel):
    id: str
    name: str
    password: str

class OutputValUser(InputValUser):
    id : str
    created_at : datetime
    class Config:
        from_attributes = True