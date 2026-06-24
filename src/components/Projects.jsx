function Projects() {
  return (
    <div className="projects-section">
      <h2>Projects</h2>

      <div className="project-card">
        <h3>Product Catalog API</h3>

        <p>
          REST API built using Node.js, Express.js and MongoDB with
          cursor-based pagination and category filtering.
        </p>

        <a
          href="https://github.com/eka404/codevector-project"
          target="_blank"
          rel="noreferrer"
        >
          View Repository
        </a>
      </div>
    </div>
  );
}

export default Projects;