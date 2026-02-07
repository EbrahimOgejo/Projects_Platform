import { useState } from "react";

function App() {
  // 🔍 Search state
  const [searchTerm, setSearchTerm] = useState("");

  // 📦 Project data (with images)
  const projects = [
    {
      id: 1,
      title: "Creative Branding Website",
      description: "A modern branding website for a creative agency.",
      category: "Web Design",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    },
    {
      id: 2,
      title: "Mobile App UI",
      description: "A sleek mobile app interface design.",
      category: "UI/UX",
      image: "https://images.unsplash.com/photo-1545235617-9465d2a55698",
    },
    {
      id: 3,
      title: "E-commerce Platform",
      description: "An online store with payment integration.",
      category: "Development",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c",
    },
  ];

  // 🔎 Filter projects based on search
  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: "40px", fontFamily: "Arial, sans-serif" }}>
      <h1>Our Projects</h1>
      <p>Browse and search through our creative projects.</p>

      {/* 🔍 Search Bar */}
      <input
        type="text"
        placeholder="Search projects..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          padding: "12px",
          width: "100%",
          maxWidth: "400px",
          marginBottom: "30px",
          fontSize: "16px",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      />

      {/* 📦 Project Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <div
              key={project.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "15px",
                backgroundColor: "#fff",
                boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
              }}
            >
              <img
                src={project.image}
                alt={project.title}
                style={{
                  width: "100%",
                  height: "160px",
                  objectFit: "cover",
                  borderRadius: "8px",
                  marginBottom: "12px",
                }}
              />

              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <small style={{ color: "#555" }}>{project.category}</small>
            </div>
          ))
        ) : (
          <p>No projects match your search.</p>
        )}
      </div>
    </div>
  );
}

export default App;
