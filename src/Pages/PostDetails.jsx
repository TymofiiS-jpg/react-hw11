import { useNavigate, useParams } from "react-router";
import { posts } from "../data";
import styles from "./postDetails.module.css";
function PostDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find((p) => p.id === id);
  if (!post) {
    return <h2 className={styles.error}>Article is not found</h2>;
  }
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>{post.title}</h1>
      <p className={styles.text}>{post.text}</p>
      <button onClick={() => navigate("/posts")} className={styles.btn}>
        Go back
      </button>
    </div>
  );
}
export default PostDetails;
