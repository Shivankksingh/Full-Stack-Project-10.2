import React, { useEffect, useState } from "react";
import { request, getToken } from "../api";
import PostForm from "../components/PostForm";

export default function Feed({ onOpenPost, onAuthChange }) {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    try {
      const data = await request("/posts");
      setPosts(data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => { fetchPosts(); }, []);

  return (
    <div>
      <h3>Feed</h3>
      {getToken() && <PostForm onCreate={() => fetchPosts()} />}
      <ul style={{ padding: 0 }}>
        {posts.map((p) => (
          <li key={p._id} style={{ listStyle: "none", border: "1px solid #ddd", padding: 12, marginBottom: 8 }}>
            <h4 style={{ margin: 0, cursor: "pointer" }} onClick={() => onOpenPost(p._id)}>{p.title}</h4>
            <small>by {p.author?.name || p.author?.username} • {new Date(p.createdAt).toLocaleString()}</small>
            <p>{p.body.slice(0, 200)}{p.body.length > 200 ? "..." : ""}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
