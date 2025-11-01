import { useState } from "react";
import PostList from "./PostList";

export default function UserCard({ user }) {
  const [showPosts, setShowPosts] = useState(false);

  return (
    <div>
      <h3>{user.name}</h3>
      <p>📧 {user.email}</p>
      <p>📞 {user.phone}</p>
      <button onClick={() => setShowPosts(!showPosts)}>
        {showPosts ? "Hide Posts" : "Show Posts"}
      </button>
      {showPosts && <PostList userId={user.id} />}
    </div>
  );
}