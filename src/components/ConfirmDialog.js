import React from "react";
import { X, AlertTriangle } from "lucide-react";
import {
  Modal,
  ModalContent,
  Button,
  ButtonGroup,
} from "../styles/StyledComponents";

const ConfirmDialog = ({
  isOpen,
  onClose,
  onConfirm,
  title = "Confirm Action",
  message = "Are you sure you want to proceed?",
  confirmText = "Confirm",
  cancelText = "Cancel",
  type = "warning", // 'warning', 'danger', 'info'
}) => {
  if (!isOpen) return null;

  const getIcon = () => {
    switch (type) {
      case "danger":
        return <AlertTriangle size={24} color="#ff6b6b" />;
      case "warning":
        return <AlertTriangle size={24} color="#ffd93d" />;
      default:
        return <AlertTriangle size={24} color="#667eea" />;
    }
  };

  const getConfirmButtonStyle = () => {
    switch (type) {
      case "danger":
        return { background: "#ff6b6b", color: "white" };
      case "warning":
        return { background: "#ffd93d", color: "#333" };
      default:
        return { background: "#667eea", color: "white" };
    }
  };

  return (
    <Modal onClick={onClose}>
      <ModalContent
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: "400px",
          padding: "24px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "16px",
          }}
        >
          {getIcon()}
          <h3
            style={{
              margin: 0,
              fontSize: "1.2rem",
              fontWeight: "600",
              color: "#333",
            }}
          >
            {title}
          </h3>
          <button
            onClick={onClose}
            style={{
              marginLeft: "auto",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "4px",
              borderRadius: "4px",
              color: "#666",
            }}
          >
            <X size={16} />
          </button>
        </div>

        <p
          style={{
            margin: "0 0 20px 0",
            color: "#666",
            lineHeight: "1.5",
          }}
        >
          {message}
        </p>

        <ButtonGroup>
          <Button type="button" className="secondary" onClick={onClose}>
            {cancelText}
          </Button>
          <Button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            style={getConfirmButtonStyle()}
          >
            {confirmText}
          </Button>
        </ButtonGroup>
      </ModalContent>
    </Modal>
  );
};

export default ConfirmDialog;
