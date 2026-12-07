from pydantic import BaseModel
import typing

# Validation for recieved payloads
# A payload must have specified format as a class with superclass as Basemodel and specified attributes as parameters

# Validation for payload asking for user creation 
class InputCreateUser(BaseModel):
    params: typing.TypedDict("params", {"username": str, "email": str, "password": str})


# Validation for payload asking for user login
class InputLoginUser(BaseModel):
    auth: typing.TypedDict("auth", {"email": str, "password": str})
