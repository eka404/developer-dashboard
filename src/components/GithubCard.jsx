import { useEffect, useState } from "react";
import axios from "axios";

function GithubCard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    axios
      .get("https://api.github.com/users/eka404")
      .then((res) => {
        setUser(res.data);
      });
  }, []);

  if (!user) return <p>Loading...</p>;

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