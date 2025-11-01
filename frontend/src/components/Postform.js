import React, { useState } from "react";
import { request } from "../api";

export default function PostForm({ onCreate }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      await request("/posts", { method: "POST", body: JSON.stringify({ title, body }) });
      setTitle(""); setBody("");
      onCreate && onCreate();
    } catch (e) {
      setErr(e.error || "Could not create post");
    }
  };

  return (
    <form onSubmit={submit} style={{ marginBottom: 16 }}>
      <h4>Create Post</h4>
      <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} /><br/>
      <textarea placeholder="Write your post..." value={body} onChange={(e) => setBody(e.target.value)} rows={4} /><br/>
      <button type="submit">Publish</button>
      {err && <p style={{ color: "red" }}>{err}</p>}
    </form>
  );
}
