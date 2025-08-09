import { useLoaderData } from "react-router-dom";
import Post from "./Post";
import styles from "./PostList.module.css";

function PostsList() {
  const posts = useLoaderData();

  return (
    <>
      {posts.length > 0 && (
        <ul className={styles.posts}>
          {posts.map((post) => (
            <Post key={post.id} id={post.id} author={post.author} body={post.body} />
          ))}
        </ul>
      )}
      {posts.length === 0 && (
        <div style={{ textAlign: "center", color: "white" }}>
          <h1 style={{ fontSize: "1.4rem" }}>There are no posts yet.</h1>
          <p>start adding your first post!</p>
        </div>
      )}
    </>
  );
}

export default PostsList;

// let modalContent;

// if (modalOn) {
//   modalContent = (
//     <Modal onClose={hideModalHandler}>
//       <NewPost onAuthorChange={authorHandler} onChangeBody={bodyHandler} />
//     </Modal>
//   );
// }
