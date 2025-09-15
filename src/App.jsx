import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import BlogDetail from "./pages/BlogDetail";
import AddBlog from "./pages/AddBlog";
function App() {
  const [blogs, setBlogs] = useState([
    { id: 1, title: "Hello React", description: "This is my new blog project.", image: "" },
  ]);

  return (
    <Router>
      <div style={{ background: "#f9f6f2", minHeight: "100vh" }}>
        <Navbar />
        <div style={{ padding: "30px", maxWidth: "800px", margin: "auto" }}>
          <Routes>
            <Route path="/" element={<Home blogs={blogs} />} />
            <Route path="/blog/:id" element={<BlogDetail blogs={blogs} />} />
            <Route path="/add" element={<AddBlog blogs={blogs} setBlogs={setBlogs} />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
export default App;
