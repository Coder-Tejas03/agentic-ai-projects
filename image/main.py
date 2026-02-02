from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

client = OpenAI()

response = client.chat.completions.create(
    model="gpt-4.1-mini",
    messages=[
        {
            "role": "user",
            "content": [
                { "type": "text", "text": "Generate a caption for this image in about 100 words" },
                { "type": "image_url", "image_url": { "url": "https://res.cloudinary.com/dlr5r5gyv/image/upload/v1770014098/401f911e-6d91-4e83-a71f-f74b8280949e_vmk69o.jpg" } }
            ] 
        }
    ]
)

print("Response: ", response.choices[0].message.content)