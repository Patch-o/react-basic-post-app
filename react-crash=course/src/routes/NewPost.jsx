import styles from "./NewPost.module.css";
import Modal from "../components/Modal";
import { Form, Link, redirect } from "react-router-dom";

function NewPost() {

  return (
    <Modal>
      <Form method="post" className={styles.form} >
        <p>
          <label htmlFor="body">Text</label>
          <textarea id="body" name="body" required rows={3} />
        </p>
        <p>
          <label htmlFor="name">Your name</label>
          <input type="text" id="name" name="author" required  />
        </p>
        <p className={styles.actions}>
          {/* type button is specified to prevent the default type**submit** of the button, so it does not submit nothing */}
          <Link to=".." type="button" >
            Cancel
          </Link>
          <button>Submit</button>
        </p>
      </Form>
    </Modal>
  );
}

export default NewPost;


export async function action({request}) {
    const formData = await request.formData();
    const postData = Object.fromEntries(formData); // {body: ..., author: ...}
    await fetch("http://localhost:8080/posts", {
      method: "POST",
      body: JSON.stringify(postData),
      headers: {
        "Content-Type": "application/json",
      },
    });
    return redirect('/')
}