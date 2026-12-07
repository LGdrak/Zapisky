from mysql.mysql import Base
from sqlalchemy import Column, String, DateTime, Boolean
from datetime import datetime

class User(Base):
    __tablename__ = "user"
    id = Column(String(50), primary_key = True)
    name = Column(String(50), nullable = False)
    password = Column(String(50))

    # Datetime in UTC at which account was created.
    created_at = Column(DateTime, default=datetime.utcnow)

    # Whether an account has been marked as deleted.
    is_deleted = Column(Boolean, default=False)