import cv2
import numpy as np
from app.core.session import session, input_name, output_names
from app.services.preprocess import preprocess_image
from app.services.postprocess import postprocess_yolov8

img = cv2.imread("image_normal.jpg")
img = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)

tensor = preprocess_image(img)
outputs = session.run(output_names, {input_name: tensor})
detections = postprocess_yolov8(outputs)

print(detections)
