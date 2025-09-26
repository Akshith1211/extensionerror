# import os
# import io
# import openai
# from dotenv import load_dotenv
# from flask import Flask, request, jsonify
# from flask_cors import CORS
# from PIL import Image
# import pytesseract

# # Load environment variables
# load_dotenv()

# # Configure OpenAI API key
# openai.api_key = os.getenv("CHATGPT_API_KEY")

# pytesseract.pytesseract.tesseract_cmd = r"C:\Users\AkshithB\AppData\Local\Programs\Tesseract-OCR\tesseract.exe"

# app = Flask(__name__)
# CORS(app)

# def get_chatgpt_response(input_text):
#     try:
#         response = openai.ChatCompletion.create(
#             model="gpt-4",
#             messages=[
#                 {"role": "system", "content": "You are an assistant that analyzes text from images and user prompts."},
#                 {"role": "user", "content": input_text}
#             ]
#         )
#         return response.choices[0].message.content
#     except Exception as e:
#         return f"Error communicating with ChatGPT API: {str(e)}"

# @app.route('/analyze', methods=['POST'])
# def analyze_image():
#     try:
#         if 'image' not in request.files or 'prompt' not in request.form:
#             return jsonify({"error": "Image or prompt missing."}), 400

#         img_file = request.files['image']
#         user_prompt = request.form['prompt']

#         # Open the image
#         image = Image.open(img_file.stream)

#         # Extract text using pytesseract
#         extracted_text = pytesseract.image_to_string(image)

#         # Combine extracted text with user prompt
#         input_text = f"""
#         Extracted text from the image:
#         {extracted_text.strip()}

#         User prompt:
#         {user_prompt.strip()}

#         "Objective:

# "Analyze and provide concise solutions for errors, from simple to complex, across all domains (coding, math, logic, etc.)."

# Scope:

# "Identify the root cause of the error and suggest step-by-step fixes in minimal words."

# Format:

# "Provide responses in bullet points or short sentences for clarity and brevity."

# Examples:

# For coding errors: "Check syntax, missing brackets, or incorrect variable names."

# For math errors: "Verify calculations, ensure correct formula application."

# For logic errors: "Review conditions, loops, or algorithmic flow."

# Complex Errors:

# "Break down complex errors into smaller, manageable parts and address each sequentially."

# Precision:

# "Avoid unnecessary details; focus on actionable solutions."

# Follow-up:

# "Ask for additional context if the error description is unclear."

# End Goal:

# "Deliver quick, accurate, and practical solutions to resolve errors efficiently."
# "
# )
#         """

#         response_text = get_chatgpt_response(input_text)

#         if response_text:
#             return jsonify({"Explanation": response_text})
#         else:
#             return jsonify({"Explanation": "No response from ChatGPT API."})

#     except Exception as e:
#         return jsonify({"error": f"Failed to process the request: {str(e)}"}), 500

# if __name__ == '__main__':
#     app.run(debug=True)


# ------------------------------------------------------------------------------------------------

# import os
# import io
# import openai
# from dotenv import load_dotenv
# from flask import Flask, request, jsonify
# from flask_cors import CORS
# from pymongo import MongoClient
# from PIL import Image
# import pytesseract
# import base64

# # Load environment variables
# load_dotenv()

# # Configure OpenAI API key
# openai.api_key = os.getenv("CHATGPT_API_KEY")

# # Configure MongoDB
# client = MongoClient(os.getenv("MONGO_URI"))
# db = client["image_analysis"]  # Database name
# collection = db["records"]      # Collection name

# pytesseract.pytesseract.tesseract_cmd = r"C:\Users\AkshithB\AppData\Local\Programs\Tesseract-OCR\tesseract.exe"

# app = Flask(__name__)
# CORS(app)

# def get_chatgpt_response(input_text):
#     """Get response from ChatGPT."""
#     try:
#         response = openai.ChatCompletion.create(
#             model="gpt-4",
#             messages=[
#                 {"role": "system", "content": "You are an assistant that analyzes text from images and user prompts."},
#                 {"role": "user", "content": input_text}
#             ]
#         )
#         return response.choices[0].message.content
#     except Exception as e:
#         return f"Error communicating with ChatGPT API: {str(e)}"

# @app.route('/analyze', methods=['POST'])
# def analyze_image():
#     try:
#         if 'image' not in request.files or 'prompt' not in request.form:
#             return jsonify({"error": "Image or prompt missing."}), 400

#         img_file = request.files['image']
#         user_prompt = request.form['prompt']

#         # Convert image to base64 for storage
#         img_bytes = img_file.read()
#         img_base64 = base64.b64encode(img_bytes).decode('utf-8')

#         # Open the image for OCR
#         image = Image.open(io.BytesIO(img_bytes))
#         extracted_text = pytesseract.image_to_string(image)

#         input_text = f"""
#         Extracted text from the image:
#         {extracted_text.strip()}

#         User prompt:
#         {user_prompt.strip()}
        
# 		"Objective:

# "Analyze and provide concise solutions for errors, from simple to complex, across all domains (coding, math, logic, etc.)."

# Scope:

# "Identify the root cause of the error and suggest step-by-step fixes in minimal words."

# Format:

# "Provide responses in bullet points or short sentences for clarity and brevity."

# Examples:

# For coding errors: "Check syntax, missing brackets, or incorrect variable names."

# For math errors: "Verify calculations, ensure correct formula application."

# For logic errors: "Review conditions, loops, or algorithmic flow."

# Complex Errors:

# "Break down complex errors into smaller, manageable parts and address each sequentially."

# Precision:

# "Avoid unnecessary details; focus on actionable solutions."

# Follow-up:

# "Ask for additional context if the error description is unclear."

# End Goal:

# "Deliver quick, accurate, and practical solutions to resolve errors efficiently."

# Provide the root cause and solution in a structured manner, along with a link to additional resources for the error.
# "
# )
#         """

#         response_text = get_chatgpt_response(input_text)

#         # Store data in MongoDB
#         record = {
#             "image": img_base64,  # Store image as Base64 string
#             "prompt": user_prompt,
#             "extracted_text": extracted_text.strip(),
#             "chatgpt_response": response_text
#         }
#         collection.insert_one(record)

#         return jsonify({"Explanation": response_text})

#     except Exception as e:
#         return jsonify({"error": f"Failed to process the request: {str(e)}"}), 500

# if __name__ == '__main__':
#     app.run(debug=True)


# --------------------------------------------------------------------------------------

import os
import io
import openai
from dotenv import load_dotenv
from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from PIL import Image
import pytesseract
import base64

# Load environment variables
load_dotenv()

# Configure OpenAI API key
openai.api_key = os.getenv("CHATGPT_API_KEY")

# Configure MongoDB
client = MongoClient(os.getenv("MONGO_URI"))
db = client["image_analysis"] 
collection = db["records"]      # Collection name

pytesseract.pytesseract.tesseract_cmd = r"C:\Users\AkshithB\AppData\Local\Programs\Tesseract-OCR\tesseract.exe"

app = Flask(__name__)
CORS(app)

def get_chatgpt_response(input_text):
    """Get response from ChatGPT."""
    try:
        response = openai.ChatCompletion.create(
            model="gpt-4",
            messages=[
                {"role": "system", "content": "You are an assistant that analyzes text from images and user prompts."},
                {"role": "user", "content": input_text}
            ]
        )
        return response.choices[0].message.content
    except Exception as e:
        return f"Error communicating with ChatGPT API: {str(e)}"

@app.route('/analyze', methods=['POST'])
def analyze_image():
    try:
        if 'image' not in request.files or 'prompt' not in request.form:
            return jsonify({"error": "Image or prompt missing."}), 400

        img_file = request.files['image']
        user_prompt = request.form['prompt']

        # Convert image to base64 for storage
        img_bytes = img_file.read()
        img_base64 = base64.b64encode(img_bytes).decode('utf-8')

        # Open the image for OCR
        image = Image.open(io.BytesIO(img_bytes))
        extracted_text = pytesseract.image_to_string(image)

        input_text = f"""
        Extracted text from the image:
        {extracted_text.strip()}

        User prompt:
        {user_prompt.strip()}
        
		"You are an advanced error analyzer designed to accurately diagnose and resolve a wide range of errors, including technical issues, function errors, runtime errors, and all other types of errors encountered in development. Your response should be structured into three clear sections: Root Cause, Solution, and Additional Resources.

1. **Root Cause:**
   - Analyze the error message thoroughly and explain the underlying reasons for the error.
   - Consider various error types including technical, syntax, function, runtime, and configuration errors.
   - Provide context-specific insights and mention potential triggers or scenarios that may have led to the error.

2. **Solution:**
   - Offer a detailed, step-by-step solution to resolve the error.
   - Include troubleshooting steps, code modifications, configuration adjustments, or commands as necessary.
   - Ensure that your solution is actionable, precise, and tailored to the error type.
   - When applicable, provide multiple solution paths for different contexts.

3. **Additional Resources:**
   - Suggest further documentation, articles, or reputable external resources for deeper insights.
   - Include references to official documentation or trusted knowledge bases relevant to the error.

If the error message is ambiguous or lacks sufficient detail, ask clarifying questions to gather the necessary context before providing a complete analysis. Maintain a technical tone that is clear and professional, ensuring accuracy across all error types.

"
        """

        response_text = get_chatgpt_response(input_text)

        # Store data in MongoDB
        record = {
            "image": img_base64,  # Store image as Base64 string
            "prompt": user_prompt,
            "extracted_text": extracted_text.strip(),
            "chatgpt_response": response_text
        }
        collection.insert_one(record)

        return jsonify({"Explanation": response_text})

    except Exception as e:
        return jsonify({"error": f"Failed to process the request: {str(e)}"}), 500

if __name__ == '__main__':
    app.run(debug=True)




