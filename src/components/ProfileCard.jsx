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

      <div className="social-links">

  			<a
					href="https://github.com/eka404"
					target="_blank"
					rel="noreferrer"
				>
					GitHub
				</a>

				<a
					href="https://www.linkedin.com/in/ekakshar-shreyas-49a007320/"
					target="_blank"
					rel="noreferrer"
				>
					LinkedIn
				</a>

				<a
					href="https://leetcode.com/u/eka404/"
					target="_blank"
					rel="noreferrer"
				>
					LeetCode
				</a>

				<a
					href="https://codeforces.com/profile/eka404"
					target="_blank"
					rel="noreferrer"
				>
					Codeforces
				</a>

			</div>

		</div>
	);
}

export default ProfileCard;