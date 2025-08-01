import os
import sys
import uuid
import logging
import asyncio
import edge_tts

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Available voices (you can add more from Edge TTS)
VOICE_OPTIONS = {
    "female1": "en-US-JennyNeural",
    "female2": "en-US-AriaNeural",
    "male1": "en-US-GuyNeural",
    "male2": "en-US-DavisNeural",
    "british_female": "en-GB-SoniaNeural",
    "british_male": "en-GB-RyanNeural",
    "australian": "en-AU-NatashaNeural"
}

async def generate_voice_async(text, voice_name="female1"):
    """
    Generate TTS audio using Edge TTS with multiple voice options.
    Returns output filename (mp3).
    """
    try:
        unique_id = str(uuid.uuid4())
        output_dir = "output"
        os.makedirs(output_dir, exist_ok=True)
        
        logger.info("Generating TTS audio...")
        
        # Get voice from options or default to female1
        voice = VOICE_OPTIONS.get(voice_name, VOICE_OPTIONS["female1"])
        
        # Generate MP3 file
        output_path = os.path.join(output_dir, f"{unique_id}.mp3")

        # Generate TTS audio
        logger.info(f"Converting text to speech using voice: {voice}...")
        communicate = edge_tts.Communicate(text, voice)
        await communicate.save(output_path)
        
        if not os.path.exists(output_path):
            raise ValueError("Output MP3 file was not created")
            
        logger.info("Audio generation completed successfully")
        return f"{unique_id}.mp3"
    
    except Exception as e:
        logger.error(f"Error in generate_voice: {str(e)}")
        exc_type, exc_value, exc_traceback = sys.exc_info()
        logger.error("Exception traceback:")
        import traceback
        for line in traceback.format_tb(exc_traceback):
            logger.error(line)
        raise ValueError(f"Error generating voice: {str(e)}")

def generate_voice(text, voice_name="female1"):
    """
    Synchronous wrapper for generate_voice_async.
    """
    return asyncio.run(generate_voice_async(text, voice_name))