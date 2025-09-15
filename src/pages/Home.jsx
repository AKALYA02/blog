import { Link } from "react-router-dom";
export default function Home({ blogs }) {
  return (
    <div>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}> Blog List</h1>
      <div style={{ display: "grid", gap: "15px" }}>
        {blogs.map((blog) => (
          <div
            key={blog.id}
            style={{
              background: "white",
              borderRadius: "8px",
              padding: "15px",
              boxShadow: "0px 2px 6px rgba(0,0,0,0.1)"
            }}
          >
            <h2>{blog.title}</h2>
            <p>{blog.description.substring(0, 60)}...</p>
            <Link to={`/blog/${blog.id}`} style={{ color: "#3b3b98" }}>Read Full Blog</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
