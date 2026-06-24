# Developer Dashboard

A modern React-based Developer Dashboard that allows users to explore GitHub profiles, repositories, repository details, and contribution activity through an interactive interface.

## Live Demo

🔗 Live Website: (https://dancing-raindrop-90fcbe.netlify.app/)

## GitHub Repository

🔗 Repository: https://github.com/eka404/developer-dashboard

---

## Features

### GitHub Profile Search

* Search any GitHub username.
* Fetch profile data dynamically using GitHub API.
* Display profile information including:

  * Name
  * Avatar
  * Public Repositories
  * Followers
  * Following

### Repository Explorer

* View all repositories of a GitHub user.
* Search repositories by name.
* Dynamic repository listing.

### Repository Details Page

* Dedicated page for every repository.
* Displays:

  * Repository Name
  * Description
  * Language
  * Stars
  * Forks
  * Open Issues
  * Default Branch
  * Visibility
  * Watchers
  * Created Date
  * Updated Date

### GitHub Contributions

* Visual contribution graph using GitHub contribution calendar.

### Developer Links

* GitHub Profile
* LinkedIn Profile
* LeetCode Profile
* Codeforces Profile

### Responsive Design

* Works across desktop and mobile devices.

---

## Tech Stack

### Frontend

* React.js
* React Router DOM
* Axios
* CSS

### APIs

* GitHub REST API

### Deployment

* Netlify

---

## Project Structure

src/
├── components/
│ ├── Navbar.jsx
│ ├── ProfileCard.jsx
│ ├── GithubCard.jsx
│ ├── CodeforcesCard.jsx
│ ├── LeetcodeCard.jsx
│ ├── RepositoryList.jsx
│ ├── ContributionCard.jsx
│ ├── Contact.jsx
│ └── Footer.jsx
│
├── pages/
│ ├── Dashboard.jsx
│ └── RepositoryDetails.jsx
│
├── App.jsx
├── App.css
└── main.jsx

---

## Installation

Clone the repository:

```bash
git clone https://github.com/eka404/developer-dashboard.git
```

Navigate to the project directory:

```bash
cd developer-dashboard
```

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

---

## API Usage

This project uses the GitHub REST API:

Profile Endpoint:

https://api.github.com/users/{username}

Repositories Endpoint:

https://api.github.com/users/{username}/repos

Repository Details Endpoint:

https://api.github.com/repos/{username}/{repoName}

---

## Future Improvements

* Dynamic Codeforces integration
* Dynamic LeetCode statistics
* GitHub activity timeline
* Dark / Light theme toggle
* Repository sorting and filtering
* User analytics dashboard

---

## Author

Ekakshar Shreyas

* GitHub: https://github.com/eka404
* LinkedIn: https://www.linkedin.com/in/ekakshar-shreyas-49a007320/

---

If you like this project, consider giving it a ⭐ on GitHub.
