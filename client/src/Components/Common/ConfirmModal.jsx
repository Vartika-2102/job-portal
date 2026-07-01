import React from "react";

const ConfirmModal = ({
  show,
  title,
  message,
  onConfirm,
  onClose,
}) => {
  if (!show) return null;

  return (
    <div
      className="modal d-block"
      style={{
        background:
          "rgba(0,0,0,0.5)",
      }}
    >
      <div className="modal-dialog modal-dialog-centered">

        <div className="modal-content">

          <div className="modal-header">
            <h5>{title}</h5>

            <button
              className="btn-close"
              onClick={onClose}
            />
          </div>

          <div className="modal-body">
            {message}
          </div>

          <div className="modal-footer">

            <button
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              className="btn btn-danger"
              onClick={onConfirm}
            >
              Confirm
            </button>

          </div>

        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;