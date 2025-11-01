export default function PostItem({ post }) {
  return (
    <li>
      <h4>{post.title}</h4>
      <p>{post.body}</p>
    </li>
  );
}