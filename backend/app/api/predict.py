from fastapi import APIRouter, UploadFile, File
from PIL import Image
import numpy as np
import io

from app.core.session import session, input_name, output_names
from app.services.preprocess import preprocess_image
from app.services.postprocess import postprocess_yolov8

router = APIRouter()

@router.post("/predict")
async def predict(file: UploadFile = File(...)):
    image_bytes = await file.read()
    image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    image_np = np.array(image)

    input_tensor = preprocess_image(image_np)

    outputs = session.run(
        output_names,
        {input_name: input_tensor}
    )

    detections = postprocess_yolov8(outputs)

    return {
        "detections": detections
    }
