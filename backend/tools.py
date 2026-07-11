from langchain_core.tools import tool
from sqlalchemy.orm import Session

from database import SessionLocal
import models


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@tool
def log_interaction(
    doctor_name: str,
    hospital: str,
    meeting_date: str,
    discussion: str,
    summary: str,
    follow_up: str,
) -> str:
    """Save a doctor interaction into the CRM."""

    db: Session = next(get_db())

    interaction = models.Interaction(
        doctor_name=doctor_name,
        hospital=hospital,
        meeting_date=meeting_date,
        discussion=discussion,
        summary=summary,
        follow_up=follow_up,
    )

    db.add(interaction)
    db.commit()
    db.refresh(interaction)

    return f"Interaction saved successfully with ID {interaction.id}"


@tool
def search_interaction(doctor_name: str) -> str:
    """Search interactions by doctor name."""

    db: Session = next(get_db())

    interactions = (
        db.query(models.Interaction)
        .filter(models.Interaction.doctor_name.ilike(f"%{doctor_name}%"))
        .all()
    )

    if not interactions:
        return "No interactions found."

    result = []

    for item in interactions:
        result.append(
            f"""
Doctor: {item.doctor_name}
Hospital: {item.hospital}
Meeting: {item.meeting_date}
Discussion: {item.discussion}
Summary: {item.summary}
Follow Up: {item.follow_up}
"""
        )

    return "\n".join(result)


@tool
def edit_interaction(
    interaction_id: int,
    discussion: str,
    summary: str,
) -> str:
    """Update an existing interaction."""

    db: Session = next(get_db())

    interaction = (
        db.query(models.Interaction)
        .filter(models.Interaction.id == interaction_id)
        .first()
    )

    if interaction is None:
        return "Interaction not found."

    interaction.discussion = discussion
    interaction.summary = summary

    db.commit()

    return "Interaction updated successfully."


@tool
def generate_summary(notes: str) -> str:
    """Generate a meeting summary."""

    return notes


@tool
def schedule_followup(
    doctor_name: str,
    follow_up_date: str,
) -> str:
    """Schedule a follow-up reminder."""

    return f"Follow-up scheduled for {doctor_name} on {follow_up_date}"


TOOLS = [
    log_interaction,
    search_interaction,
    edit_interaction,
    generate_summary,
    schedule_followup,
]