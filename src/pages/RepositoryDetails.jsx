import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import { useNavigate } from "react-router-dom";


function RepositoryDetails() {
	const navigate = useNavigate();
  const { username, repoName } = useParams();

  const [repo, setRepo] = useState(null);
	const [languages, setLanguages] = useState({});

  useEffect(() => {
    axios
      .get(`https://api.github.com/repos/${username}/${repoName}`)
      .then((res) => {
        setRepo(res.data);
      });

		axios
			.get(`https://api.github.com/repos/${username}/${repoName}/languages`)
			.then((res) => {
				setLanguages(res.data);
			});
  }, [username,repoName]);

  if (!repo) return <ClipLoader />;

  return (
    <div className="container">

			<button
				onClick={() => navigate(-1)}
				className="back-btn"
			>
				← Back
			</button>

      <h1>{repo.name}</h1>
      <p>{repo.description}</p>
      <br />
      <p>Language: {repo.language}</p>

			<p>Default Branch: {repo.default_branch}</p>
			<p>
				Visibility:
				{" "}
				{repo.visibility}
			</p>
			<p>
				Watchers:
				{" "}
				{repo.watchers_count}
			</p>

			<p>Stars: {repo.stargazers_count}</p>
			<h3>Languages Used</h3>

			{Object.keys(languages).map((lang) => (
				<p key={lang}>{lang}</p>
			))}

			<p>Forks: {repo.forks_count}</p>
			<p>Open Issues: {repo.open_issues_count}</p>
			<p>
				Created:
				{" "}
				{new Date(repo.created_at).toLocaleDateString()}
			</p>
			<p>
				Updated:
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