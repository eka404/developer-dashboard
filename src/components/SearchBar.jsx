import { useState } from "react";

function SearchBar({ onSearch }) {
  const [username, setUsername] = useState("");

  const handleSubmit = () => {
    if (!username.trim()) return;

    onSearch(username);
  };

  return (
    <div className="search-container">
      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            onSearch(username);
          }
        }}
      />  

      <button onClick={handleSubmit}>
        Search
      </button>
    </div>
  );
}

export default SearchBar;