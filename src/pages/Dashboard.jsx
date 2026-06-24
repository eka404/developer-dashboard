import Navbar from "../components/Navbar";
import ProfileCard from "../components/ProfileCard";
import GithubCard from "../components/GithubCard";
import CodeforcesCard from "../components/CodeforcesCard";
import LeetcodeCard from "../components/LeetcodeCard";
import Projects from "../components/Projects";
import Footer from "../components/Footer";
import RepositoryList from "../components/RepositoryList";
import { useState } from "react";
import SearchBar from "../components/SearchBar";

function Dashboard() {
  const [githubUser, setGithubUser] = useState("eka404");

  return (
    <>
      <Navbar />

      <div className="container">
        <SearchBar onSearch={setGithubUser} />
        <ProfileCard username={githubUser} />

        <div className="cards">
          <GithubCard username={githubUser} />
          <CodeforcesCard />
          <LeetcodeCard />
        </div>

        <Projects />
        <RepositoryList username={githubUser} />
        <Footer />
      </div>
    </>
  );
}

export default Dashboard;