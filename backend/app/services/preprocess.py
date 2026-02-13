import cv2
import numpy as np
from app.core.config import IMG_SIZE

def preprocess_image(image: np.ndarray) -> np.ndarray:
    """
    Input  : RGB image (H, W, 3)
    Output : Tensor (1, 3, 640, 640)
    """

    image = cv2.resize(image, (IMG_SIZE, IMG_SIZE))
    image = image.astype(np.float32) / 255.0
    image = np.transpose(image, (2, 0, 1))
    image = np.expand_dims(image, axis=0)

    return image
