import React, { useState, useEffect } from "react";
import axios from "axios";

const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:5000/api";

function App() {
  const [token, setToken] = useState("");
  const [reviews, setReviews] = useState([]);
  const [book, setBook] = useState("");
  const [review, setReview] = useState("");

  useEffect(() => {
    if (token) {
      axios.get(`${API_BASE}/reviews`, {
        headers: { Authorization: `Bearer ${token}` }
      }).then(res => setReviews(res.data));
    }
  }, [token]);

  const login = async () => {
    const res = await axios.post(`${API_BASE}/auth/login`, {
      username: "testuser",
      password: "password"
    });
    setToken(res.data.token);
  };

  const addReview = async () => {
    await axios.post(`${API_BASE}/reviews`, 
      { book, review },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    const res = await axios.get(`${API_BASE}/reviews`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setReviews(res.data);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Book Review App</h1>
      {!token ? (
        <button onClick={login}>Login as Test User</button>
      ) : (
        <div>
          <h2>Add Review</h2>
          <input placeholder="Book" value={book} onChange={e => setBook(e.target.value)} />
          <input placeholder="Review" value={review} onChange={e => setReview(e.target.value)} />
          <button onClick={addReview}>Submit</button>
          <h2>Reviews</h2>
          <ul>
            {reviews.map((r, i) => (
              <li key={i}><b>{r.book}</b>: {r.review}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
