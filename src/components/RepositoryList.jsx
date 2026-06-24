import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function RepositoryList() {
  const [repos, setRepos] = useState(null);

  useEffect(() => {
    axios
      .get("https://api.github.com/users/eka404/repos")
      .then((res) => {
        setRepos(res.data);
      });
  }, []);

  if (!repos) return <p>Loading...</p>;

  return (
    <div className="card">
      <h2>Repositories</h2>

      {repos.map((repo) => (
  			<div className="repo-card" key={repo.id}>
  				<Link to={`/repo/${repo.name}`}>
    				<h3>{repo.name}</h3>
  				</Link>

  				<p>{repo.description}</p>
				</div>
			))}
    </div>
  );
}

export default RepositoryList;