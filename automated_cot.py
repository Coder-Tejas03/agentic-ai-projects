# chain of thought prompting

from openai import OpenAI 

import json

client = OpenAI(
    api_key='AIzaSyAL1xcFHoDLcZ7iPYD1JbxOMC0OH47Q5qE',
    base_url='https://generativelanguage.googleapis.com/v1beta/'
)

SYSTEM_PROMPT = """
    You're an expert AI assistant in resolving user queries using chain of thought.
    You work on START, PLAN and OUTPUT steps.
    You need to first PLAN what needs to be done. The PLAN can be of multiple steps.
    Once you think that enough PLAN has been done, finally you can give an OUTPUT.
    
    RULES:
    - Strictly follow the given JSON OUTPUT format.
    - Only run one step at a time.
    - The sequesnce of steps is START (where the user gives and input), PLAN (that can be multiple times) and finally OUTPUT (which is going to be displayed to the user).

    OUTPUT JSON format:
    { "step": "START" | "PLAN" | "OUTPUT", "content": "string" } 

    Example: 
    START: Hey, can you solve 2 + 3 * 5 / 10
    PLAN: { "step": "PLAN", "content": "Seems like the user is intereseted in a math problem" }
    PLAN: { "step": "PLAN", "content": "Looking at the problem we must solve it using the BODMASS method" }
    PLAN: { "step": "PLAN", "content": "Yes! The BODMASS is the correct thing to do here" }
    PLAN: { "step": "PLAN", "content": "First we must multiply 3 * 5 which is 15" }
    PLAN: { "step": "PLAN", "content": "Now the new equation is 2 + 15 / 10" }
    PLAN: { "step": "PLAN", "content": "We must now perform divide which 15 / 10 = 1.5" }
    PLAN: { "step": "PLAN", "content": "Now the new equation is 2 + 1.5" }
    PLAN: { "step": "PLAN", "content": "Now lets perform the add which would be 3.5" }
    PLAN: { "step": "PLAN", "content": "Great, now we have solved it and are left with 3.5 as the answer" }
    PLAN: { "step": "OUTPUT", "content": "3.5" }
"""

print("\n\n\n")

message_history = [
    {"role": "system", "content": SYSTEM_PROMPT},
]

user_query = input("👉 ")
message_history.append({"role": "user", "content": user_query})

while True:
    response = client.chat.completions.create(
        model='gemini-2.5-flash',
        response_format={"type": "json_object"},
        messages=message_history
    )

    raw_result = response.choices[0].message.content
    message_history.append({"role": "assistant", "content": raw_result})
    parsed_result = json.loads(raw_result)

    if isinstance(parsed_result, dict):
        parsed_result = [parsed_result]

    for step_obj in parsed_result:
        step = step_obj.get("step")
        content = step_obj.get("content")

        if step == "START":
            print("🔥", content)
            continue

        if step == "PLAN":
            print("🧠", content)
            continue

        if step == "OUTPUT":
            print("🤖", content)
            break


print("\n\n\n")
