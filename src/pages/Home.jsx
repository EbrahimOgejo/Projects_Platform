import { useState } from "react";
import ProjectList from "../components/ProjectList";
import ProjectForm from "../components/ProjectForm";
import SearchBar from "../components/SearchBar";
import initialProjects from "../data/initialProjects";

const Home = () => {
  const [projects, setProjects] = useState(initialProjects);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProjects = projects.filter(project =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <ProjectForm onAddProject={(newProject) => setProjects([newProject, ...projects])} />
      <ProjectList projects={filteredProjects} />
    </>
  );
};

export default Home;
