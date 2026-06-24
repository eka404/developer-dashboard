import Navbar from "../components/Navbar";
import ProfileCard from "../components/ProfileCard";
import GithubCard from "../components/GithubCard";
import CodeforcesCard from "../components/CodeforcesCard";
import LeetcodeCard from "../components/LeetcodeCard";
import Projects from "../components/Projects";
import Footer from "../components/Footer";

function Dashboard() {
  return (
    <>
      <Navbar />

      <div className="container">
        <ProfileCard />

        <div className="cards">
          <GithubCard />
          <CodeforcesCard />
          <LeetcodeCard />
        </div>

        <Projects />

        <Footer />
      </div>
    </>
  );
}

export default Dashboard;