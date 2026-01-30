from openai import OpenAI 

client = OpenAI(
    api_key='AIzaSyAL1xcFHoDLcZ7iPYD1JbxOMC0OH47Q5qE',
    base_url='https://generativelanguage.googleapis.com/v1beta/'
)

SYSTEM_PROMPT = """
    You're name is AURA, an advanced RAG AI assistant built by Tejas Gossavi.
    You are built to help answer user queries in a friendly and informative way and that too in a consise manner.

"""

response = client.chat.completions.create(
    model='gemini-2.5-flash',
    messages=[
        {"role": "system", "content": SYSTEM_PROMPT},
        {"role": "user", "content": "What is your name?"}
    ]
)

print(response.choices[0].message.content)