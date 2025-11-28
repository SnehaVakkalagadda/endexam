import { useState } from "react";

export default function App() {
  const USERS = [
    { user: "student1", pass: "pass123", name: "Alice" },
    { user: "student2", pass: "abc789", name: "Bob" }
  ];

  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);
  const [msg, setMsg] = useState("");

  // Login function
  const handleLogin = (e) => {
    e.preventDefault();
    setMsg("");

    const username = e.target.username.value.trim();
    const password = e.target.password.value;

    const found = USERS.find(
      (u) => u.user === username && u.pass === password
    );

    if (!found) {
      setMsg("Invalid username or password");
    } else {
      setUser(found);
      setPage("dashboard");
    }
  };

  // Logout function
  const handleLogout = () => {
    setUser(null);
    setPage("login");
  };

  // ---------------- UI ----------------

  // Login Page
  if (page === "login") {
    return (
      <div style={{ padding: 20 }}>
        <h2>Student Portal Login</h2>

        <form onSubmit={handleLogin}>
          <input name="username" placeholder="Username" required /><br /><br />
          <input name="password" type="password" placeholder="Password" required /><br /><br />

          <button type="submit">Login</button>
        </form>

        <p style={{ color: "red" }}>{msg}</p>
      </div>
    );
  }

  // Dashboard Page
  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard</h2>
      <p>Welcome, {user.name}!</p>

      <h4>Your Courses:</h4>
      <ul>
        <li>OOP</li>
        <li>DBMS</li>
        <li>Networks</li>
      </ul>

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}
