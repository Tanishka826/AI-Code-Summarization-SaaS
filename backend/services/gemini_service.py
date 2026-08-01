import os
from dotenv import load_dotenv
from groq import Groq

# Load environment variables
load_dotenv()

# Initialize Groq client
client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

def summarize_code(code):
    prompt = f"""
You are a senior software engineer and technical documentation writer.

Analyze the following source code and generate clean, professional documentation.

IMPORTANT RULES:
- Do NOT use Markdown.
- Do NOT use #, ##, ### headings.
- Do NOT use **bold** formatting.
- Do NOT use triple backticks (```).
- Do NOT include code blocks unless explicitly necessary.
- Use plain English only.
- Make the output look like professional software documentation.

Use exactly this format:

PROJECT SUMMARY

Write a concise summary.

--------------------------------------------------

CODE EXPLANATION

Explain the program step by step in simple English.

--------------------------------------------------

IMPORTANT FUNCTIONS / CLASSES

List the important functions or classes and explain each briefly.

--------------------------------------------------

TIME COMPLEXITY

Mention only the time complexity.

SPACE COMPLEXITY

Mention only the space complexity.

--------------------------------------------------

SUGGESTIONS FOR IMPROVEMENT

Provide 4–6 practical suggestions.

Source Code:
{code}
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "system",
                "content": "You are an expert software engineer."
            },
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0.3,
        max_tokens=1200
    )

    return response.choices[0].message.content
def generate_documentation(code):
    prompt = f"""
You are a senior software engineer and technical documentation writer.

Generate clean, professional software documentation for the following source code.

IMPORTANT RULES:
- Do NOT use Markdown.
- Do NOT use #, ##, ### headings.
- Do NOT use **bold** formatting.
- Do NOT use triple backticks (```).
- Do NOT include code blocks unless absolutely necessary.
- Write in simple, professional English.
- Keep the documentation well-structured and easy to read.

Use exactly this format:

PROJECT DOCUMENTATION

--------------------------------------------------

OVERVIEW

Provide a brief overview of the project.

--------------------------------------------------

WORKING

Explain how the program works step by step.

--------------------------------------------------

FUNCTIONS / METHODS

List the important functions or methods and explain their purpose.

--------------------------------------------------

INPUT

Describe the program input.

--------------------------------------------------

OUTPUT

Describe the expected output.

--------------------------------------------------

ALGORITHM

Explain the algorithm in simple steps.

--------------------------------------------------

TIME COMPLEXITY

Mention only the time complexity.

--------------------------------------------------

SPACE COMPLEXITY

Mention only the space complexity.

--------------------------------------------------

ADVANTAGES

List 3–5 advantages of the implementation.

--------------------------------------------------

CONCLUSION

Write a short conclusion about the program.

Source Code:
{code}
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "system",
                "content": "You are a senior software engineer."
            },
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0.3,
        max_tokens=1500
    )

    return response.choices[0].message.content
def generate_readme(code):
    prompt = f"""
You are an expert software engineer.

Generate a professional GitHub README.md for the following source code.

Include:

# Project Title

## Description

## Features

## Technologies Used

## Installation

## Usage

## Project Structure

## Example Output

## Future Improvements

## License

Source Code:

{code}
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "system",
                "content": "You are an expert software engineer."
            },
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0.3,
        max_tokens=1500
    )

    return response.choices[0].message.content