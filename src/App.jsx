import { useEffect, useRef, useState } from "react";
import "./index.css";

function App() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const inputRef = useRef(null);
  const topRef = useRef(null);

  // ✅ Fetch data using useEffect
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch users");
        }
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setFilteredUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // ✅ Auto focus input on load
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  // ✅ Handle search
  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);

    const filtered = users.filter((user) =>
      user.name.toLowerCase().includes(value.toLowerCase())
    );

    setFilteredUsers(filtered);
  };

  // ✅ Focus button
  const focusInput = () => {
    inputRef.current.focus();
  };

  // ✅ Scroll to top
  const scrollToTop = () => {
    topRef.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="container">
      <div ref={topRef}></div>

      <h1>User Directory</h1>

      {/* Search */}
      <input
        ref={inputRef}
        type="text"
        placeholder="Search user..."
        value={search}
        onChange={handleSearch}
      />

      {/* Buttons */}
      <div className="buttons">
        <button onClick={focusInput}>Focus Input</button>
        <button onClick={scrollToTop}>Scroll to Top</button>
      </div>

      {/* Loading */}
      {loading && <p>Loading...</p>}

      {/* Error */}
      {error && <p className="error">{error}</p>}

      {/* User List */}
      <div className="user-list">
        {filteredUsers.map((user) => (
          <div className="card" key={user.id}>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <p>{user.address.city}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;