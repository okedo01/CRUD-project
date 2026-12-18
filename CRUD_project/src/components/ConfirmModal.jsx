
const ConfirmModal = ({ onConfirm, onCancel, message }) => {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Delete comment</h2>

        <p>{message}</p>

        <div className="modal-actions">
          <button className="cancel-btn" onClick={onCancel}>
            NO, CANCEL
          </button>

          <button className="delete-btn" onClick={onConfirm}>
            YES, DELETE
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
