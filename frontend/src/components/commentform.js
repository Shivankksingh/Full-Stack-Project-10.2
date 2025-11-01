import React, { useState } from "react";
import { request } from "../api";

export default function CommentForm({ postId, onAdded }) {
  const [text, setText] = useState("");
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      const data = await request(`/comments/${postId}`, { method: "POST", body: JSON.stringify({ text }) });
      setText(""); onAdded && onAdded(data);
    } catch (e) {
      setErr(e.error || "Could not add comment");
    }
  };

  return (
    <form onSubmit={submit}>
      <textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} /><br/>
      <button type="submit">Comment</button>
      {err && <p style={{ color: "red" }}>{err}</p>}
    </form>
  );
}
