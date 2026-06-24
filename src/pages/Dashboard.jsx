import Navbar from "../components/Navbar";
import ProfileCard from "../components/ProfileCard";
import GithubCard from "../components/GithubCard";
import CodeforcesCard from "../components/CodeforcesCard";
import LeetcodeCard from "../components/LeetcodeCard";
import Projects from "../components/Projects";
import Footer from "../components/Footer";
import RepositoryList from "../components/RepositoryList";
import Contact from "../components/Contact";
import ContributionCard from "../components/ContributionCard";
import SearchBar from "../components/SearchBar";
import { useState } from "react";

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
          <LeetcodeCard username="eka404" />
        </div>
        <br />
        <div>
          <Contact />
        </div>
        <br />
        <ContributionCard username={githubUser} />
        <Projects />
        <br />
        <RepositoryList username={githubUser} />
        <Footer />
      </div>
    </>
  );
}

export default Dashboard;