import { Routes, Route, Navigate } from "react-router-dom";
import RealtimePage from "../pages/RealtimePage";
import UploadPage from "../pages/UploadPage";

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<RealtimePage />} />
            <Route path="/upload" element={<UploadPage />} />
            <Route path="*" element={<Navigate to="/" />} />
        </Routes>
    );
}
