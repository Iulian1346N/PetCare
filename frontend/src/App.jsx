import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import AnimalePage from "./pages/AnimalePage.jsx";
import MyAnimalsPage from "./pages/MyAnimalsPage.jsx";
import AnimalDetaliuPage from "./pages/AnimalDetaliuPage.jsx";
import DesprePage from "./pages/DesprePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<AnimalePage />} />
        <Route path="animalele-mele" element={<MyAnimalsPage />} />
        <Route path="animale/:id" element={<AnimalDetaliuPage />} />
        <Route path="despre" element={<DesprePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}