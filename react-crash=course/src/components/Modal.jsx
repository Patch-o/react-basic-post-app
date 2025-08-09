import { useNavigate } from "react-router-dom";
import styles from "./Modal.module.css";

function Modal({ children, }) {
  
const navigate = useNavigate();

  function closeHandler() {
    navigate('..')
  }
  
  return (
    <>
      <div className={styles.backDrop} onClick={closeHandler} />
      <dialog className={styles.modal} open>
        {children}
      </dialog>
    </>
  );
}

export default Modal;
