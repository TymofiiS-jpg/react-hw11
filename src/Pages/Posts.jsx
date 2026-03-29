import { Link } from "react-router";
import { posts } from "../data";
import styles from "./posts.module.css";
function Posts() {
  return (
    <div className={styles.container}>
      <h1 className={styles.list}>Post list</h1>
      {posts.map((post) => (
        <div key={post.id} className={styles.item}>
          <Link to={`/posts/${post.id}`}>{post.title}</Link>
        </div>
      ))}
    </div>
  );
}
export default Posts;
