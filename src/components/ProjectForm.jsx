import { useState } from "react";

const ProjectForm = ({ onAddProject }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    image: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddProject({ ...formData, id: Date.now() });
    setFormData({ title: "", description: "", category: "", image: "" });
  };

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <input name="title" placeholder="Project Title" value={formData.title} onChange={handleChange} required />
      <input name="category" placeholder="Category" value={formData.category} onChange={handleChange} />
      <input name="image" placeholder="Image URL" value={formData.image} onChange={handleChange} />
      <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange} />
      <button type="submit">Add Project</button>
    </form>
  );
};

export default ProjectForm;
