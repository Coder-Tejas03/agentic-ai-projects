from openai import OpenAI 
import requests

client = OpenAI(
    api_key='AIzaSyAL1xcFHoDLcZ7iPYD1JbxOMC0OH47Q5qE',
    base_url='https://generativelanguage.googleapis.com/v1beta/'
)

def get_weather(city: str):
    url = f"https://wttr.in/{city.lower()}?format=%C+%t"
    response = requests.get(url)

    if response.status_code == 200:
        return f"The current weather of {city} is: {response.text}"
    
    return "Sorry, Something went wrong!"

def main():
    user_query = input("> ")
    response = client.chat.completions.create(
        model='gemini-2.5-flash',
        messages=[
            {"role": "user", "content": user_query}
        ]
    )

    print(f"Response: {response.choices[0].message.content}")

print(get_weather("Mumbai"))