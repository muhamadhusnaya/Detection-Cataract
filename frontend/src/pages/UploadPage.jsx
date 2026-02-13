import { Link } from "react-router-dom";
import UploadImage from "../components/UploadImage";

export default function UploadPage() {
    return (
        <div className="flex flex-col text-white">
            <h1 className="text-2xl md:text-3xl font-bold text-center mb-6 tracking-wide">
                Aplikasi Deteksi Katarak
                <span className="block md:inline md:ml-2 text-lg font-light text-fuchsia-400 opacity-90">
                    (YOLOv8)
                </span>
            </h1>

            {/* TABS NAVIGATION */}
            <div className="flex bg-[#231e45] rounded-full p-1 mb-8 shadow-inner max-w-lg mx-auto w-full">
                <Link to="/" className="flex-1">
                    <button className="w-full py-2.5 rounded-full text-white/50 hover:text-white hover:bg-white/5 transition-colors text-sm md:text-base font-medium">
                        📷 Kamera Real-time
                    </button>
                </Link>
                <button className="flex-1 py-2.5 rounded-full bg-[#3a3360] text-white text-sm md:text-base font-semibold shadow-lg border border-white/10 transition-all">
                    📁 Upload File Mata
                </button>
            </div>

            <p className="text-center text-xs md:text-sm text-gray-300 mb-6 px-4 opacity-80">
                Unggah foto mata dari galeri perangkat Anda untuk dianalisis.
            </p>

            {/* UPLOAD AREA */}
            <div className="w-full bg-[#0f0b29] rounded-xl p-6 border border-white/10 min-h-[300px] flex flex-col items-center justify-center relative overflow-hidden">
                <UploadImage />
            </div>
        </div>
    );
}
