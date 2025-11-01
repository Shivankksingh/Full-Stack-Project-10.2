import React, { useState } from "react";
import { request, setToken } from "../api";

export default function Login({ onLogin }) {
  const [usernameOrEmail, setUsernameOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      const data = await request("/auth/login", { method: "POST", body: JSON.stringify({ usernameOrEmail, password }) });
      setToken(data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      onLogin(data.user);
    } catch (e) {
      setErr(e.error || "Login failed");
    }
  };

  return (
    <form onSubmit={submit} style={{ maxWidth: 400 }}>
      <h3>Login</h3>
      <input placeholder="Username or email" value={usernameOrEmail} onChange={(e) => setUsernameOrEmail(e.target.value)} /><br/>
      <input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} /><br/>
      <button type="submit">Login</button>
      {err && <p style={{ color: "red" }}>{err}</p>}
    </form>
  );
}
