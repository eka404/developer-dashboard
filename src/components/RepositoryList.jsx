import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ClipLoader } from "react-spinners";

function RepositoryList({ username }) {
  const [repos, setRepos] = useState([]);
	const [loading, setLoading] = useState(true);
	const [search, setSearch] = useState("");
	const [error, setError] = useState(false);

	useEffect(() => {
		setLoading(true);

		axios
			.get(`https://api.github.com/users/${username}/repos`)
			.then((res) => {
				setRepos(res.data);
				setLoading(false);
			})
			.catch(() => {
				setLoading(false);
				setError(true);
			});
	}, [username]);

  if (loading) return <ClipLoader />;
	if(error){
		return (
			<div className="card">
				Failed To Load Repositories
			</div>
		);
	}

	const filteredRepos = repos.filter((repo) =>
		repo.name
			.toLowerCase()
			.includes(search.toLowerCase())
	);

  return (
    <div className="card">
      <h2>Repositories</h2>

			<input
				className="repo-search"
				type="text"
				placeholder="Search Repository..."
				value={search}
				onChange={(e) => setSearch(e.target.value)}
			/>

      {filteredRepos.map((repo) => (
  			<div className="repo-card" key={repo.id}>
  				<Link to={`/repo/${username}/${repo.name}`}>
    				<h3>{repo.name}</h3>
  				</Link>

  				<p>{repo.description}</p>

					<p>
					⭐ {repo.stargazers_count}
					</p>

					<p>
					🍴 {repo.forks_count}
					</p>

					<p>
					{repo.language}
					</p>

					<h2>
						Repositories ({filteredRepos.length})
					</h2>

				</div>
			))}
    </div>
  );
}

export default RepositoryList;