import React, { useEffect, useState } from "react";
import { request, getToken } from "../api";
import CommentForm from "../components/CommentForm";

export default function PostView({ id, onBack }) {
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);

  const fetch = async () => {
    try {
      const data = await request(`/posts/${id}`);
      setPost(data.post); setComments(data.comments);
    } catch (e) { console.error(e); }
  };

  useEffect(() => { fetch(); }, [id]);

  const onCommentAdded = (comment) => setComments((c) => [...c, comment]);

  return (
    <div>
      <button onClick={onBack}>← Back</button>
      {!post ? <p>Loading...</p> : (
        <>
          <h2>{post.title}</h2>
          <small>by {post.author?.name} • {new Date(post.createdAt).toLocaleString()}</small>
          <p>{post.body}</p>

          <hr />
          <h4>Comments</h4>
          {comments.map((c) => (
            <div key={c._id} style={{ borderBottom: "1px solid #eee", padding: 8 }}>
              <b>{c.author?.name}</b> <small>{new Date(c.createdAt).toLocaleString()}</small>
              <p>{c.text}</p>
            </div>
          ))}

          {getToken() ? <CommentForm postId={id} onAdded={onCommentAdded} /> : <p>Login to comment.</p>}
        </>
      )}
    </div>
  );
}
