import { useParams } from "react-router-dom";
export default function BlogDetail({ blogs }) {
  const { id } = useParams();
  const blog = blogs.find((b) => b.id === Number(id));
  if (!blog) return <p>❌ Blog not found</p>;
  return (
    <div style={{ background: "white", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 6px rgba(0,0,0,0.1)" }}>
      <h1>{blog.title}</h1>
      {blog.image && (
        <img
          src={blog.image}
          alt="blog"
          style={{ width: "100%", maxWidth: "500px", margin: "15px 0", borderRadius: "6px" }}
        />
      )}
      <p>{blog.description}</p>
    </div>
  );
}
