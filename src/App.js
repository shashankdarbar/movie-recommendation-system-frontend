import React, { useState, useEffect } from "react";

function App() {
  const [movie, setMovie] = useState("");
  const [allMovies, setAllMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [recommendations, setRecommendations] = useState([]);

  // Load all movies when page loads
  useEffect(() => {
    fetch("http://127.0.0.1:5000/movies")
      .then(res => res.json())
      .then(data => setAllMovies(data));
  }, []);

  // Filter movies while typing
  const handleSearch = (value) => {
    setMovie(value);

    const filtered = allMovies.filter((m) =>
      m.toLowerCase().includes(value.toLowerCase())
    );

    setFilteredMovies(filtered.slice(0, 5)); 
  };

  const getRecommendations = async (selectedMovie) => {
    setMovie(selectedMovie);
    setFilteredMovies([]);

    const response = await fetch("http://127.0.0.1:5000/recommend", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ movie: selectedMovie })
    });

    const data = await response.json();
    setRecommendations(data);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🎬 Movie Recommendation System</h1>

      <input
        type="text"
        value={movie}
        onChange={(e) => handleSearch(e.target.value)}
        placeholder="Search movie..."
        style={{ padding: "10px", width: "300px" }}
      />

      {/* Dropdown suggestions */}
      <div style={{ width: "300px", margin: "auto", textAlign: "left" }}>
        {filteredMovies.map((m, index) => (
          <div
            key={index}
            style={{
              padding: "8px",
              cursor: "pointer",
              borderBottom: "1px solid #ddd"
            }}
            onClick={() => getRecommendations(m)}
          >
            {m}
          </div>
        ))}
      </div>

      <div style={{ marginTop: "30px" }}>
        {recommendations.map((rec, index) => (
          <div key={index} style={{ margin: "10px" }}>
            🎥 {rec}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;