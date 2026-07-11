import os
from typing import TypedDict

from dotenv import load_dotenv

from langgraph.graph import StateGraph, END

from langchain_groq import ChatGroq

load_dotenv()


# -----------------------------
# Load LLM
# -----------------------------
llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    groq_api_key=os.getenv("GROQ_API_KEY")
)


# -----------------------------
# State
# -----------------------------
class AgentState(TypedDict):
    user_input: str
    response: str


# -----------------------------
# AI Node
# -----------------------------
def ai_node(state: AgentState):

    response = llm.invoke(state["user_input"])

    return {
        "response": response.content
    }


# -----------------------------
# Build Graph
# -----------------------------
builder = StateGraph(AgentState)

builder.add_node("ai", ai_node)

builder.set_entry_point("ai")

builder.add_edge("ai", END)

graph = builder.compile()