from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
import config_parser



engine = create_engine(config_parser.config.get("DATABASE","DATABASE_URL"))

Local_session = sessionmaker(bind=engine, autoflush = False)

Base = declarative_base()


# Try to connect to database
def get_db():
    try:
        db = Local_session()
        return db
    finally:
        db.close()



