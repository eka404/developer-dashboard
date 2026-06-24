import { useEffect, useState } from "react";
import axios from "axios";
import { ClipLoader } from "react-spinners";

function CodeforcesCard() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    axios
      .get("https://codeforces.com/api/user.info?handles=eka404")
      .then((res) => {
        setUser(res.data.result[0]);
      })
      .catch((err) => {
        console.log(err);
        setError(true);
      });
  }, []);

  if (error) {
    return (
      <div className="card">
        <h2>Codeforces</h2>
        <p>Unable to load data</p>
      </div>
    );
  }

  if (!user) return <ClipLoader />;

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