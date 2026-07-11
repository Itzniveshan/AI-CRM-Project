from langgraph.prebuilt import create_react_agent
from langchain_core.messages import HumanMessage

from llm import llm
from prompts import SYSTEM_PROMPT
from tools import TOOLS

# Create the LangGraph ReAct Agent
agent = create_react_agent(
    model=llm,
    tools=TOOLS,
    prompt=SYSTEM_PROMPT,
)


def ask_ai(message: str) -> str:
    """
    Send a user message to the LangGraph agent
    and return the final AI response.
    """

    result = agent.invoke(
        {
            "messages": [
                HumanMessage(content=message)
            ]
        }
    )

    return result["messages"][-1].content