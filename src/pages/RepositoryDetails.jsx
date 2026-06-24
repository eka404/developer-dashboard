import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function RepositoryDetails() {
  const { repoName } = useParams();

  const [repo, setRepo] = useState(null);

  useEffect(() => {
    axios
      .get(`https://api.github.com/repos/eka404/${repoName}`)
      .then((res) => {
        setRepo(res.data);
      });
  }, [repoName]);

  if (!repo) return <h2>Loading...</h2>;

  return (
    <div className="container">

      <h1>{repo.name}</h1>

      <p>{repo.description}</p>

      <br />

      <p>Language: {repo.language}</p>

      <p>Stars: {repo.stargazers_count}</p>

      <p>Forks: {repo.forks_count}</p>

      <p>
        Last Updated:
        {" "}
        {new Date(repo.updated_at).toLocaleDateString()}
      </p>

      <br />

      <a
        href={repo.html_url}
        target="_blank"
        rel="noreferrer"
      >
        View on GitHub
      </a>

    </div>
  );
}

export default RepositoryDetails;