from dotenv import load_dotenv
from openai import OpenAI
from typing_extensions import TypedDict
from typing import Optional, Literal 
from langgraph.graph import StateGraph, START, END 

load_dotenv()

client = OpenAI()

class State(TypedDict):
    user_query: str 
    structure: Optional[str]
    is_good: Optional[bool]
    llm_output: Optional[str]
    attempts: int


STRUCTURE = """
The output must be explainable with an additional 1 or 2 examples making it very easier to understand and remember.

    Examples:

    Q: What is 10 - 2?
    A: 10 - 2 equals 8. Lets understand it with a real world example. Let's say you have 10 mangoes and you gave 2 mangoes to your friend, the you will be left with 8 mangoes only since 2 of them are not there with you now!
"""


def chatbot(state: State):
    print("Chatbot Node")

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            { "role": "user", "content": state["user_query"] }
        ]
    )

    state["llm_output"] = response.choices[0].message.content
    state["attempts"] += 1
    return state 


def evaluator(state: State):
    print("Evaluator Node")

    SYSTEM_PROMPT = f"""
        You are an expert evaluator.

        User Question:
        { state["user_query"] }

        Required Structure:
        { state["structure"] }

        LLM Response:
        { state["llm_output"] }

        Reply ONLY with True or False.
    """

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            { "role": "system", "content": SYSTEM_PROMPT }
        ]
    )

    verdict = response.choices[0].message.content.strip().lower()
    state["is_good"] = verdict == "true"
    return state


def route(state: State) -> Literal["retry", "end"] :
    print("Routing Decision")

    if state["is_good"]:
        return "end"

    if state["attempts"] >= 5:
        return "end"

    return "retry"


builder = StateGraph(State)


builder.add_node("chatbot", chatbot)
builder.add_node("evaluator", evaluator)

builder.add_edge(START, "chatbot")
builder.add_edge("chatbot", "evaluator")
builder.add_conditional_edges("evaluator", route, {
    "retry": "chatbot",
    "end": END 
})


graph = builder.compile()

initial_state: State = {
    "user_query": "What is 100 - 50?",
    "structure": STRUCTURE,
    "llm_output": None,
    "attempts": 0,
    "is_good": None,
}

final_state = graph.invoke(State(initial_state))


print("\n\n Final State:")
print(final_state)