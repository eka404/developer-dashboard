import { useEffect, useState } from "react";
import axios from "axios";
import { ClipLoader } from "react-spinners";

function GithubCard({ username }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    axios
      .get(`https://api.github.com/users/${username}`)
      .then((res) => {
        setUser(res.data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });

  }, [username]);

  if (loading) return <ClipLoader />;

  if (!user) return <p>User Not Found</p>;

  return (
    <div className="card">
      <h2>GitHub</h2>

      <p>Name: {user.name}</p>
      <p>Repositories: {user.public_repos}</p>
      <p>Followers: {user.followers}</p>
      <p>Following: {user.following}</p>
    </div>
  );
}

export default GithubCard;