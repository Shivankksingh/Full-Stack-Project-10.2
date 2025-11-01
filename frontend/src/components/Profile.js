import React, { useEffect, useState } from "react";
import { request } from "../api";

export default function Profile({ username }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await request(`/auth/profile/${username}`, { method: "GET" });
        setUser(data);
      } catch (e) { console.error(e); }
    };
    load();
  }, [username]);

  if (!user) return <p>Loading...</p>;
  return (
    <div>
      <h3>{user.name} (@{user.username})</h3>
      <p>{user.bio}</p>
      <small>Joined: {new Date(user.createdAt).toLocaleDateString()}</small>
    </div>
  );
}
