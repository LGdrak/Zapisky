from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBasic, HTTPBasicCredentials

import config_parser
config_parser.run()

from mysql.mysql import Base, engine
from sqlalchemy.orm import Session
from mysql.model import User


# Local packages
import mysql.schema
import payload_validation
import mysql.mysql



app: FastAPI = FastAPI()
security = HTTPBasic()

def run():
    Base.metadata.create_all(bind=engine)

    app.add_middleware(
        CORSMiddleware,
        allow_origins=["http://localhost:5173"], 
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )


def get_current_username(credentials: HTTPBasicCredentials = Depends(security)):
        is_username = secrets.compare_digest(credentials.username.encode(), b"admin")
        is_password = secrets.compare_digest(credentials.password.encode(), b"password")
        if not (is_username and is_password):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Incorrect username or password",
                headers={"WWW-Authenticate": "Basic"},
            )
        return credentials.username


def add_user_to_db(user: mysql.schema.InputValUser, db:Session = mysql.mysql.get_db()):
    new_user: User = User(name = user.name, id = user.id)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)


def validate_new_user(email: str):
    # Return True whether user with such arguments can be created and False if not.


    # Open database.
    db: Session = mysql.mysql.get_db()

    # Check whether email already existsin the databse.
    if db.query(User).filter_by(id=email).first() is not None:
        return False
    return True


"""
Expose FastAPI ports
"""

@app.put("/create_account")
def create_account(params: payload_validation.InputCreateUser):
    if validate_new_user(params.params["email"]):
        new_user: mysql.schema.InputValUser = mysql.schema.InputValUser(id=params.params["email"], name=params.params["username"], password=params.params["password"])
        add_user_to_db(new_user)
    else:
        raise HTTPException(status_code=409, detail="Email already in use.")


@app.get("/login")
def login(auth: payload_validation.InputLoginUser):
    db: Session = mysql.mysql.get_db()
    if db.query(User).filter_by(id=auth.auth["email"], password=auth.auth["password"]).first() is None:
        raise HTTPException(status_code=409, detail="Incorrect email or password.")


if __name__ == "__main__":
    run()