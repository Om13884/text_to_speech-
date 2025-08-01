import os
from uuid import uuid4

UPLOAD_DIR = "uploads"
OUTPUT_DIR = "output"

os.makedirs(UPLOAD_DIR, exist_ok=True)
os.makedirs(OUTPUT_DIR, exist_ok=True)

def get_output_path(filename):
    return os.path.join(OUTPUT_DIR, filename)

async def save_upload_file(upload_file, folder):
    os.makedirs(folder, exist_ok=True)
    ext = os.path.splitext(upload_file.filename)[-1]
    unique_name = f"{uuid4()}{ext}"
    file_path = os.path.join(folder, unique_name)
    with open(file_path, "wb") as buffer:
        buffer.write(await upload_file.read())
    return file_path 