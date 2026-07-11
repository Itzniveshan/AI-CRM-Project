from pydantic import BaseModel
from typing import Optional


class InteractionBase(BaseModel):
    doctor_name: str
    hospital: str
    meeting_date: str
    discussion: str
    summary: str
    follow_up: str


class InteractionCreate(InteractionBase):
    pass


class InteractionUpdate(BaseModel):
    doctor_name: Optional[str] = None
    hospital: Optional[str] = None
    meeting_date: Optional[str] = None
    discussion: Optional[str] = None
    summary: Optional[str] = None
    follow_up: Optional[str] = None


class InteractionResponse(InteractionBase):
    id: int

    class Config:
        from_attributes = True


class ChatRequest(BaseModel):
    message: str


class ChatResponse(BaseModel):
    response: str