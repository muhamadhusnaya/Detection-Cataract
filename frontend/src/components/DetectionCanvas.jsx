import { useMemo } from "react";

export default function DetectionCanvas({ detections, width, height }) {
    // --- PERBAIKAN LABEL TERBALIK ---
    // Coba tukar ID di sini.
    // Jika sebelumnya 0: Normal, sekarang ubah jadi 0: Cataract
    const CLASS_CONFIG = {
        0: { label: "Cataract", color: "#ff0055" }, // Merah (Katarak)
        1: { label: "Normal", color: "#00ff00" }, // Hijau (Normal)
    };

    const processedDetections = useMemo(() => {
        if (!Array.isArray(detections) || detections.length === 0) return [];

        return detections
            .map((det) => {
                if (!det || !det.bbox) return null;

                const [x1, y1, x2, y2] = det.bbox.map(Number);
                const conf = det.confidence;

                // Ambil ID Class
                let cid = det.class_id ?? det.class ?? det.cls ?? 0;

                // --- LOGIKA PENENTUAN LABEL YANG LEBIH AMAN ---
                // Kita prioritaskan nama kelas dari Backend jika ada,
                // supaya tidak tergantung pada urutan angka 0 atau 1.
                let config;

                if (det.class_name) {
                    // Jika backend mengirim "Normal" atau "Cataract" (text)
                    const nameLower = det.class_name.toLowerCase();
                    if (nameLower.includes("cataract")) {
                        config = { label: "Cataract", color: "#ff0055" }; // Merah
                    } else {
                        config = { label: "Normal", color: "#00ff00" }; // Hijau
                    }
                } else {
                    // Fallback menggunakan ID jika backend tidak kirim nama
                    config = CLASS_CONFIG[cid] || {
                        label: "Unknown",
                        color: "white",
                    };
                }

                return {
                    x: x1,
                    y: y1,
                    w: x2 - x1,
                    h: y2 - y1,
                    label: config.label,
                    color: config.color,
                    score: (conf * 100).toFixed(0) + "%",
                    isCataract: config.label.toLowerCase() === "cataract",
                };
            })
            .filter(Boolean);
    }, [detections]);

    if (!width || !height) return null;

    return (
        <svg
            viewBox={`0 0 ${width} ${height}`}
            style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                pointerEvents: "none",
                zIndex: 50,
                overflow: "visible",
            }}
        >
            {processedDetections.map((det, i) => (
                <g key={i}>
                    {/* Shadow Box */}
                    <rect
                        x={det.x}
                        y={det.y}
                        width={det.w}
                        height={det.h}
                        fill="none"
                        stroke="black"
                        strokeWidth="6"
                        opacity="0.3"
                    />

                    {/* Main Box */}
                    <rect
                        x={det.x}
                        y={det.y}
                        width={det.w}
                        height={det.h}
                        fill="none"
                        stroke={det.color}
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeDasharray={det.isCataract ? "0" : "10,5"}
                    />

                    {/* Label Pill */}
                    <g transform={`translate(${det.x}, ${det.y - 28})`}>
                        <rect
                            x="0"
                            y="0"
                            width={det.label.length * 10 + 40}
                            height="24"
                            rx="4"
                            fill={det.color}
                            stroke="white"
                            strokeWidth="1"
                        />
                        <text
                            x="8"
                            y="17"
                            fill="white"
                            fontSize="14"
                            fontWeight="bold"
                            fontFamily="sans-serif"
                            style={{
                                textShadow: "0px 1px 2px rgba(0,0,0,0.5)",
                            }}
                        >
                            {det.label} | {det.score}
                        </text>
                    </g>
                </g>
            ))}
        </svg>
    );
}
