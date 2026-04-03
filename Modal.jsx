import ReactDOM from "react-dom";
import "./portal.css";

function Modal({ children, onClose }) {
  return ReactDOM.createPortal(
    <div className="overlay">
      <div className="modal">
        {children}
        <button onClick={onClose} className="close-btn">
          Close
        </button>
      </div>
    </div>,
    document.getElementById("portal-root")
  );
}

export default Modal;