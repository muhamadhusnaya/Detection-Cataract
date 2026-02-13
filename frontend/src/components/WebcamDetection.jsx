import { useEffect, useRef, useState } from "react";
import { api } from "../services/api";
import DetectionCanvas from "./DetectionCanvas";
import StatsOverlay from "./StatsOverlay";

const SAMPLE_INTERVAL_MS = 200; // Interval deteksi dalam ms

export default function WebcamDetection({ deviceId }) {
    const videoRef = useRef(null);
    const [detections, setDetections] = useState([]);
    const [videoSize, setVideoSize] = useState({ w: 0, h: 0 });
    const [status, setStatus] = useState("idle");
    const [latency, setLatency] = useState(0);
    const [fps, setFps] = useState(0);

    const frameCounter = useRef(0);
    const lastTime = useRef(performance.now());

    // 1. SETUP KAMERA BERDASARKAN DEVICE ID
    useEffect(() => {
        let stream = null;

        const startStream = async () => {
            try {
                const constraints = {
                    video: {
                        // Gunakan deviceId dari props jika ada
                        deviceId: deviceId ? { exact: deviceId } : undefined,
                        width: { ideal: 640 },
                        height: { ideal: 480 },
                    },
                    audio: false,
                };

                stream = await navigator.mediaDevices.getUserMedia(constraints);

                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    videoRef.current.onloadedmetadata = () => {
                        setVideoSize({
                            w: videoRef.current.videoWidth,
                            h: videoRef.current.videoHeight,
                        });
                    };
                }
            } catch (err) {
                console.error("Gagal akses kamera:", err);
            }
        };

        startStream();

        // Cleanup function: Matikan kamera saat component unmount
        return () => {
            if (stream) {
                stream.getTracks().forEach((track) => track.stop());
            }
        };
    }, [deviceId]); // Re-run jika deviceId berubah

    // 2. LOOP DETEKSI
    useEffect(() => {
        let intervalId;
        let busy = false;

        const detectFrame = async () => {
            if (!videoRef.current || busy || videoSize.w === 0) return;
            busy = true;
            setStatus("processing");

            try {
                // Capture frame ke canvas memory
                const canvas = document.createElement("canvas");
                canvas.width = videoSize.w;
                canvas.height = videoSize.h;
                const ctx = canvas.getContext("2d");
                ctx.drawImage(videoRef.current, 0, 0, videoSize.w, videoSize.h);

                const blob = await new Promise((resolve) =>
                    canvas.toBlob(resolve, "image/jpeg", 0.7)
                );

                const formData = new FormData();
                formData.append("file", blob);

                const t0 = performance.now();
                const res = await api.post("/predict", formData);
                const t1 = performance.now();

                setLatency(Math.round(t1 - t0));
                setDetections(res.data.detections || []);
                setStatus("idle");

                // Hitung FPS
                frameCounter.current++;
                const now = performance.now();
                if (now - lastTime.current >= 1000) {
                    setFps(frameCounter.current);
                    frameCounter.current = 0;
                    lastTime.current = now;
                }
            } catch (error) {
                console.error("Error deteksi:", error);
                setStatus("error");
            } finally {
                busy = false;
            }
        };

        if (videoSize.w > 0) {
            intervalId = setInterval(detectFrame, SAMPLE_INTERVAL_MS);
        }

        return () => clearInterval(intervalId);
    }, [videoSize]);

    return (
        <div className="w-full h-full relative bg-black">
            {/* Video Element */}
            <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-contain"
            />

            {/* Overlay Bounding Box */}
            <div className="absolute inset-0 pointer-events-none">
                <DetectionCanvas
                    detections={detections}
                    width={videoSize.w}
                    height={videoSize.h}
                />
            </div>

            {/* Stats (Opsional: FPS di pojok kiri atas) */}
            <div className="absolute top-2 left-2 z-30">
                <StatsOverlay fps={fps} latency={latency} status={status} />
            </div>
        </div>
    );
}
