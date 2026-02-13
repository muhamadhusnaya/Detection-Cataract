import AppRoutes from "./routes/AppRoutes";
import "./styles/app.css";

function App() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#2b225f] via-[#1b163f] to-[#120d2d] p-4 font-sans">
            {/* Main Card Wrapper */}
            <div className="w-full max-w-3xl bg-[#1a1538]/95 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/5 relative">
                {/* Content */}
                <div className="p-6 md:p-10 pb-16">
                    <AppRoutes />
                </div>

                {/* Footer (Absolute Bottom) */}
                <div className="absolute bottom-4 left-0 right-0 text-center text-[10px] text-white/30 tracking-wider uppercase">
                    Project Deteksi Katarak © 2025
                </div>
            </div>
        </div>
    );
}

export default App;
