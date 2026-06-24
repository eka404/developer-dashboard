// CodeforcesCard.jsx

import { useEffect, useState } from "react";
import axios from "axios";

function CodeforcesCard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    axios
      .get("https://codeforces.com/api/user.info?handles=eka404")
      .then((res) => {
        setUser(res.data.result[0]);
      });
  }, []);

  if (!user) return <div className="card">Loading...</div>;

  return (
    <div className="card">
      <h2>Codeforces</h2>

      <p>Handle: {user.handle}</p>
      <p>Rating: {user.rating}</p>
      <p>Max Rating: {user.maxRating}</p>
      <p>Rank: {user.rank}</p>
    </div>
  );
}

export default CodeforcesCard;