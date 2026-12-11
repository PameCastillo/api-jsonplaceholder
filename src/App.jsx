import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Users from "./pages/Users";
import Posts from "./pages/Posts";
import UserDetail from "./pages/UserDetail";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="container">
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/usuarios" element={<Users />} />
            <Route path="/publicaciones" element={<Posts />} />
            <Route path="/usuarios/:id" element={<UserDetail />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;