import ProjectCard from "./ProjectCard";

const ProjectList = ({ projects }) => {
  return (
    <div className="project-grid">
      {projects.length > 0 ? (
        projects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))
      ) : (
        <p>No projects found.</p>
      )}
    </div>
  );
};

export default ProjectList;
