from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from agent import ask_ai
from fastapi.middleware.cors import CORSMiddleware

import models
import schemas

from database import engine, get_db

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="AI CRM Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "AI CRM Backend Running"}


# Create Interaction
@app.post("/interactions", response_model=schemas.InteractionResponse)
def create_interaction(
    interaction: schemas.InteractionCreate,
    db: Session = Depends(get_db)
):

    new_interaction = models.Interaction(
        doctor_name=interaction.doctor_name,
        hospital=interaction.hospital,
        meeting_date=interaction.meeting_date,
        discussion=interaction.discussion,
        summary=interaction.summary,
        follow_up=interaction.follow_up,
    )

    db.add(new_interaction)
    db.commit()
    db.refresh(new_interaction)

    return new_interaction


@app.get("/interactions", response_model=list[schemas.InteractionResponse])
def get_interactions(db: Session = Depends(get_db)):
    return db.query(models.Interaction).all()

@app.get("/interactions/{interaction_id}", response_model=schemas.InteractionResponse)
def get_interaction(interaction_id: int, db: Session = Depends(get_db)):

    interaction = db.query(models.Interaction).filter(
        models.Interaction.id == interaction_id
    ).first()

    if not interaction:
        raise HTTPException(status_code=404, detail="Interaction not found")

    return interaction

@app.put("/interactions/{interaction_id}")
def update_interaction(
    interaction_id: int,
    updated: schemas.InteractionCreate,
    db: Session = Depends(get_db)
):

    interaction = db.query(models.Interaction).filter(
        models.Interaction.id == interaction_id
    ).first()

    if not interaction:
        raise HTTPException(status_code=404, detail="Interaction not found")

    interaction.doctor_name = updated.doctor_name
    interaction.hospital = updated.hospital
    interaction.meeting_date = updated.meeting_date
    interaction.discussion = updated.discussion
    interaction.summary = updated.summary
    interaction.follow_up = updated.follow_up

    db.commit()

    return {"message": "Updated Successfully"}

@app.delete("/interactions/{interaction_id}")
def delete_interaction(
    interaction_id: int,
    db: Session = Depends(get_db)
):

    interaction = db.query(models.Interaction).filter(
        models.Interaction.id == interaction_id
    ).first()

    if not interaction:
        raise HTTPException(status_code=404, detail="Interaction not found")

    db.delete(interaction)
    db.commit()

    return {"message": "Deleted Successfully"}

from pydantic import BaseModel
from agent import ask_ai

class ChatRequest(BaseModel):
    message: str


@app.post("/chat")
def chat(request: ChatRequest):
    response = ask_ai(request.message)

    return {
        "response": response
    }