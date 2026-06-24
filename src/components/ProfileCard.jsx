import { useEffect, useState } from "react";
import axios from "axios";

function ProfileCard() {

  const [user,setUser] = useState(null);

  useEffect(() => {
    axios
      .get("https://api.github.com/users/eka404")
      .then((res) => {
        setUser(res.data);
      });
  }, []);

  if(!user) return <p>Loading...</p>;

  return (
    <div className="profile-card">

      <img
        src={user.avatar_url}
        alt="profile"
      />

      <h1>{user.name}</h1>

      <p>B.Tech CSE @ BIT Mesra</p>
      <p>Public Repositories: {user.public_repos}</p>
      <p>C++ • React • Node.js • MongoDB</p>

    </div>
  );
}

export default ProfileCard;