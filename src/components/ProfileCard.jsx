import { useEffect, useState } from "react";
import axios from "axios";
import { ClipLoader } from "react-spinners";

function ProfileCard({ username }) {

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

	if (!user) return <p>User not found</p>;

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
					href={user.html_url}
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