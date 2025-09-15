import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
export default function AddBlog({ blogs, setBlogs }) {
  return (
    <div style={{ background: "white", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 6px rgba(0,0,0,0.1)" }}>
      <h1>Add Blog</h1>
      <Formik
        initialValues={{ title: "", description: "", image: "" }}
        validationSchema={Yup.object({
          title: Yup.string().required("Title is required"),
          description: Yup.string().required("Description is required"),
        })}
        onSubmit={(values, { resetForm }) => {
          const newBlog = { id: blogs.length + 1, ...values };
          setBlogs([...blogs, newBlog]);
          resetForm();
        }}
      >
        {({ setFieldValue }) => (
          <Form style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <label>Blog Title</label>
            <Field name="title" style={{ padding: "8px", border: "1px solid #ccc" }} />
            <ErrorMessage name="title" component="div" style={{ color: "red" }} />

            <label>Description</label>
            <Field as="textarea" name="description" rows="5" style={{ padding: "8px", border: "1px solid #ccc" }} />
            <ErrorMessage name="description" component="div" style={{ color: "red" }} />

            <label>Upload Image</label>
            <input
              type="file"
              onChange={(event) => {
                const reader = new FileReader();
                reader.onload = () => setFieldValue("image", reader.result);
                reader.readAsDataURL(event.currentTarget.files[0]);
              }}
            />
            <button type="submit" style={{ background: "#3b3b98", color: "white", padding: "10px", border: "none", borderRadius: "5px" }}>
              Submit Blog
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}
