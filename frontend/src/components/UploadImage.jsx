import { useState } from "react";
import { api } from "../services/api";
import DetectionCanvas from "./DetectionCanvas";

export default function UploadImage() {
    const [imageUrl, setImageUrl] = useState(null);
    const [detections, setDetections] = useState([]);
    const [status, setStatus] = useState("idle");

    async function handleUpload(e) {
        const file = e.target.files[0];
        if (!file) return;

        // Reset state saat upload baru
        setDetections([]);
        setImageUrl(URL.createObjectURL(file));
        setStatus("processing");

        const formData = new FormData();
        formData.append("file", file);

        try {
            const res = await api.post("/predict", formData);
            setDetections(res.data.detections || []);
            setStatus("done");
        } catch (err) {
            console.error(err);
            setStatus("error");
        }
    }

    return (
        <div className="flex flex-col items-center w-full max-w-2xl mx-auto p-4">
            {/* INPUT FILE */}
            <label className="block mb-6 w-full">
                <span className="sr-only">Choose profile photo</span>
                <input
                    type="file"
                    accept="image/*"
                    onChange={handleUpload}
                    className="block w-full text-sm text-gray-500
                    file:mr-4 file:py-2 file:px-4
                    file:rounded-full file:border-0
                    file:text-sm file:font-semibold
                    file:bg-fuchsia-50 file:text-fuchsia-700
                    hover:file:bg-fuchsia-100
                    cursor-pointer"
                />
            </label>

            {/* AREA PREVIEW GAMBAR & HASIL DETEKSI */}
            {imageUrl && (
                <div
                    className="relative w-full rounded-lg overflow-hidden border border-gray-600 shadow-xl"
                    // Style ini penting agar wrapper mengikuti ukuran gambar
                    style={{ maxWidth: "100%" }}
                >
                    {/* 1. Gambar Asli */}
                    <img
                        src={imageUrl}
                        alt="preview"
                        className="block w-full h-auto"
                        // Pastikan gambar tidak ada margin aneh
                    />

                    {/* 2. Canvas Overlay */}
                    {/* Kita asumsikan output model YOLO adalah 640x640. 
                        Jika backend Anda me-resize output ke ukuran asli gambar, 
                        logic ini perlu sedikit disesuaikan. 
                        Namun default raw postprocess biasanya 640. */}
                    {detections.length > 0 && (
                        <div className="absolute inset-0 z-10 pointer-events-none">
                            <DetectionCanvas
                                detections={detections}
                                width={640} // Ukuran dasar model (ViewBox width)
                                height={640} // Ukuran dasar model (ViewBox height)
                            />
                        </div>
                    )}
                </div>
            )}

            {/* STATUS INDICATOR */}
            <div className="mt-4 text-white">
                {status === "processing" && (
                    <p className="animate-pulse">⏳ Sedang Menganalisis...</p>
                )}
                {status === "done" && (
                    <p className="text-green-400">
                        ✅ Deteksi Selesai: {detections.length} objek ditemukan
                    </p>
                )}
                {status === "error" && (
                    <p className="text-red-400">❌ Terjadi Kesalahan</p>
                )}
            </div>
        </div>
    );
}
