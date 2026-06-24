function LeetcodeCard({ username }) {
  return (
    <div className="card">
      <h2>LeetCode</h2>

      <p>Username: {username}</p>
      <p>Profile Status: Active</p>

      <a
        href="https://leetcode.com/u/eka404/"
        target="_blank"
        rel="noreferrer"
      >
        View Profile
      </a>
    </div>
  );
}

export default LeetcodeCard;