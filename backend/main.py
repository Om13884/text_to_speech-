import os
from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse, HTMLResponse
from fastapi.staticfiles import StaticFiles
from voice_clone import generate_voice
from utils import save_upload_file, get_output_path

app = FastAPI(title="Text-to-Speech API")

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost",
    "http://127.0.0.1"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins temporarily for debugging
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["*"]
)

# Serve audio files from 'output' directory
if not os.path.exists("output"):
    os.makedirs("output")
app.mount("/output", StaticFiles(directory="output"), name="output")

@app.get("/", response_class=HTMLResponse)
async def root():
    return """
    <html>
        <head>
            <title>Text-to-Speech API</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 40px; }
                code { background: #f4f4f4; padding: 2px 6px; }
            </style>
        </head>
        <body>
            <h1>Text-to-Speech API</h1>
            <p>Available endpoints:</p>
            <ul>
                <li><code>POST /generate-voice</code> - Generate speech from text</li>
                <li><code>GET /download/{filename}</code> - Download generated audio</li>
            </ul>
            <p>To test the API, use the frontend application or send a POST request to <code>/generate-voice</code> with:</p>
            <ul>
                <li>text: The text to convert to speech</li>
                <li>audio: (optional) Reference audio file for voice</li>
            </ul>
        </body>
    </html>
    """

@app.post("/generate-voice")
async def generate_voice_endpoint(
    text: str = Form(...),
    voice: str = Form("female1"),  # Default to female1 voice
    audio: UploadFile = File(None)  # Make audio file optional
):
    try:
        # Log the request details
        print(f"Received request - Text: {text}, Voice: {voice}")
        
        # Generate TTS audio with selected voice
        try:
            from voice_clone import generate_voice_async
            output_filename = await generate_voice_async(text, voice)
            print(f"Generated audio file: {output_filename}")
        except Exception as e:
            print(f"Error in generate_voice_async: {str(e)}")
            return JSONResponse(
                {"error": f"Error generating voice: {str(e)}"}, 
                status_code=500
            )
        output_path = get_output_path(output_filename)
        print(f"Output path: {output_path}")
        if not os.path.exists(output_path):
            print("Error: Output file does not exist")
            return JSONResponse(
                {"error": "Audio file was not created"}, 
                status_code=500
            )
        print("Successfully generated audio")
        return {"filename": output_filename}
    except Exception as e:
        print(f"Unexpected error: {str(e)}")
        return JSONResponse(
            {"error": f"Server error: {str(e)}"}, 
            status_code=500
        )

@app.get("/download/{filename}")
def download_audio(filename: str):
    output_path = get_output_path(filename)
    if not os.path.exists(output_path):
        return JSONResponse({"error": "File not found."}, status_code=404)
    return FileResponse(output_path, media_type="audio/wav", filename=filename) 