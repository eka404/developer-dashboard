import { GitHubCalendar } from "react-github-calendar";

function ContributionCard({ username }) {
  return (
    <div className="card">
      <h2>GitHub Contributions</h2>

      <GitHubCalendar username={username} />
    </div>
  );
}

export default ContributionCard;