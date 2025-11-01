import React, { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Feed from "./pages/Feed";
import PostView from "./pages/PostView";
import Profile from "./pages/Profile";

export default function App() {
  // Very simple navigation state (replace with React Router for larger app)
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user") || "null"));
  const [view, setView] = useState({ name: "feed", payload: null });

  const navigate = (name, payload = null) => setView({ name, payload });

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("feed");
  };

  return (
    <div style={{ maxWidth: 800, margin: "2rem auto", padding: "0 1rem" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ margin: 0, cursor: "pointer" }} onClick={() => navigate("feed")}>MyBlog</h2>
        <nav>
          {user ? (
            <>
              <button onClick={() => navigate("profile", user.username)}>Profile</button>
              <button onClick={logout} style={{ marginLeft: 8 }}>Logout</button>
            </>
          ) : (
            <>
              <button onClick={() => navigate("login")}>Login</button>
              <button onClick={() => navigate("register")} style={{ marginLeft: 8 }}>Register</button>
            </>
          )}
        </nav>
      </header>

      <main style={{ marginTop: 20 }}>
        {view.name === "feed" && <Feed onOpenPost={(id) => navigate("post", id)} onAuthChange={setUser} />}
        {view.name === "post" && <PostView id={view.payload} onBack={() => navigate("feed")} onAuthChange={setUser} />}
        {view.name === "login" && <Login onLogin={(u) => { setUser(u); navigate("feed"); }} />}
        {view.name === "register" && <Register onRegister={(u) => { setUser(u); navigate("feed"); }} />}
        {view.name === "profile" && <Profile username={view.payload} />}
      </main>
    </div>
  );
}
