import React, { useState } from "react";
import { request, setToken } from "../api";

export default function Register({ onRegister }) {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      const data = await request("/auth/register", {
        method: "POST",
        body: JSON.stringify({ name, username, email, password }),
      });
      setToken(data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      onRegister(data.user);
    } catch (e) {
      setErr(e.error || "Registration failed");
    }
  };

  return (
    <form onSubmit={submit} style={{ maxWidth: 400 }}>
      <h3>Register</h3>
      <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} /><br/>
      <input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} /><br/>
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} /><br/>
      <input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} /><br/>
      <button type="submit">Register</button>
      {err && <p style={{ color: "red" }}>{err}</p>}
    </form>
  );
}
