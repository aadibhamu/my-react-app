import { useState } from "react";
import Modal from "./Modal";

function Twentyseven() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>React Portal Perfect Example</h2>

      <button onClick={() => setShowModal(true)}>
        Open Modal
      </button>

      {showModal && (
        <Modal onClose={() => setShowModal(false)}>
          <h3>This Modal is rendered using Portal 🚀</h3>
        </Modal>
      )}
    </div>
  );
}

export default Twentyseven;