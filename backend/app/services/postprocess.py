import numpy as np
import cv2  # Pastikan import cv2
from app.core.config import CLASS_NAMES, CONF_THRESHOLD

# Threshold untuk menghapus kotak tumpuk (semakin kecil, semakin agresif)
NMS_THRESHOLD = 0.45 

def postprocess_yolov8(preds):
    output = preds[0]
    output = output[0]
    output = output.transpose()

    boxes = []
    scores = []
    class_ids = []

    # 1. LOOPING DATA MENTAH
    for row in output:
        classes_scores = row[4:]
        class_id = np.argmax(classes_scores)
        conf = classes_scores[class_id]

        if conf < CONF_THRESHOLD:
            continue

        xc, yc, w, h = row[:4]
        left = int(xc - (w / 2))
        top = int(yc - (h / 2))
        width = int(w)
        height = int(h)

        boxes.append([left, top, width, height])
        scores.append(float(conf))
        class_ids.append(int(class_id))

    # 2. FILTER NMS (Wajib ada agar tidak tumpuk 10 kotak)
    indices = cv2.dnn.NMSBoxes(boxes, scores, CONF_THRESHOLD, NMS_THRESHOLD)

    results = []
    if len(indices) > 0:
        for i in indices.flatten():
            x, y, w, h = boxes[i]
            
            # Perbaikan: Kirim class_name agar frontend tidak bingung ID
            c_id = int(class_ids[i])
            c_name = CLASS_NAMES[c_id] if c_id < len(CLASS_NAMES) else "Unknown"

            results.append({
                "class_id": c_id,
                "class_name": c_name, # Frontend akan pakai nama ini
                "confidence": float(scores[i]),
                "bbox": [float(x), float(y), float(x + w), float(y + h)]
            })

    # Urutkan confidence tertinggi
    results.sort(key=lambda x: x['confidence'], reverse=True)
    return results[:2] # Batasi max 2 mata