import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import WebcamDetection from "../components/WebcamDetection";

export default function RealtimePage() {
    const [devices, setDevices] = useState([]);
    const [selectedDeviceId, setSelectedDeviceId] = useState("");
    const [isCameraActive, setIsCameraActive] = useState(false);

    // 1. Ambil daftar kamera saat halaman dimuat
    useEffect(() => {
        const getDevices = async () => {
            try {
                const list = await navigator.mediaDevices.enumerateDevices();
                const videoInputs = list.filter((d) => d.kind === "videoinput");
                setDevices(videoInputs);
                if (videoInputs.length > 0) {
                    setSelectedDeviceId(videoInputs[0].deviceId);
                }
            } catch (err) {
                console.error("Gagal mengambil device:", err);
            }
        };
        getDevices();
    }, []);

    // 2. Handle Tombol Start/Stop
    const handleStartStop = () => {
        setIsCameraActive(!isCameraActive);
    };

    return (
        <div className="flex flex-col text-white">
            {/* HEADER */}
            <h1 className="text-2xl md:text-3xl font-bold text-center mb-6 tracking-wide">
                Aplikasi Deteksi Katarak
                <span className="block md:inline md:ml-2 text-lg font-light text-fuchsia-400 opacity-90">
                    (YOLOv8)
                </span>
            </h1>

            {/* TABS NAVIGATION */}
            <div className="flex bg-[#231e45] rounded-full p-1 mb-8 shadow-inner max-w-lg mx-auto w-full">
                <button className="flex-1 py-2.5 rounded-full bg-gradient-to-r from-fuchsia-600 to-pink-600 text-white text-sm md:text-base font-semibold shadow-lg transition-all">
                    📷 Kamera Real-time
                </button>
                <Link to="/upload" className="flex-1">
                    <button className="w-full py-2.5 rounded-full text-white/50 hover:text-white hover:bg-white/5 transition-colors text-sm md:text-base font-medium">
                        📁 Upload File Mata
                    </button>
                </Link>
            </div>

            {/* DESCRIPTION */}
            <p className="text-center text-xs md:text-sm text-gray-300 mb-6 px-4 leading-relaxed opacity-80">
                Arahkan mata Anda ke kamera untuk dianalisis, pastikan
                pencahayaan bagus untuk hasil yang lebih akurat.
            </p>

            {/* VIDEO CONTAINER BOX */}
            <div className="relative w-full aspect-video bg-[#0a0a0a] rounded-xl overflow-hidden shadow-2xl border border-white/10 group">
                {/* LOGIKA KAMERA: Jika Active render Component, Jika tidak render Placeholder */}
                {isCameraActive ? (
                    <WebcamDetection deviceId={selectedDeviceId} />
                ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white/20">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-16 w-16 mb-2"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1}
                                d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                            />
                        </svg>
                        <span className="text-sm">Camera Offline</span>
                    </div>
                )}

                {/* BOTTOM CONTROLS BAR (Overlay) */}
                <div className="absolute bottom-0 left-0 right-0 h-14 bg-black/80 backdrop-blur-sm border-t border-white/10 flex items-center justify-between px-4 z-20">
                    {/* TOMBOL START */}
                    <button
                        onClick={handleStartStop}
                        className={`px-6 py-1.5 rounded text-xs font-bold tracking-wider transition-all shadow-lg ${
                            isCameraActive
                                ? "bg-red-500 hover:bg-red-600 text-white"
                                : "bg-[#ff4d4d] hover:bg-[#ff3333] text-white"
                        }`}
                    >
                        {isCameraActive ? "STOP" : "START"}
                    </button>

                    {/* SELECT DEVICE */}
                    <div className="flex items-center gap-2 relative group cursor-pointer">
                        <span className="text-[10px] md:text-xs text-white/50 uppercase font-semibold">
                            Select Device
                        </span>
                        <select
                            value={selectedDeviceId}
                            onChange={(e) => {
                                setSelectedDeviceId(e.target.value);
                                // Restart kamera jika sedang aktif agar pindah device
                                if (isCameraActive) {
                                    setIsCameraActive(false);
                                    setTimeout(
                                        () => setIsCameraActive(true),
                                        100
                                    );
                                }
                            }}
                            className="bg-transparent text-white text-xs font-semibold border border-white/20 rounded px-2 py-1 outline-none focus:border-fuchsia-500 cursor-pointer appearance-none pr-6 text-right w-32 md:w-40 truncate"
                        >
                            {devices.map((device, idx) => (
                                <option
                                    key={device.deviceId}
                                    value={device.deviceId}
                                    className="bg-[#1a1538] text-white"
                                >
                                    {device.label || `Camera ${idx + 1}`}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>
        </div>
    );
}
