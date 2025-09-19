import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Homepage } from "./screen/HomePage/sections/Homepage.jsx";

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Homepage />} />
            </Routes>
        </BrowserRouter>
    );
}
