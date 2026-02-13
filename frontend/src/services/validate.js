export function validateDetections(data) {
    if (!data || !Array.isArray(data.detections)) {
        throw new Error("Invalid response: detections missing");
    }

    data.detections.forEach((d, i) => {
        if (!Array.isArray(d.bbox) || d.bbox.length !== 4) {
            throw new Error(`Invalid bbox at index ${i}`);
        }
        if (typeof d.confidence !== "number") {
            throw new Error(`Invalid confidence at index ${i}`);
        }
        if (typeof d.class_name !== "string") {
            throw new Error(`Invalid class_name at index ${i}`);
        }
    });

    return data.detections;
}
