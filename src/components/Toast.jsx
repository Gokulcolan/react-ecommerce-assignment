import { CheckCircle, XCircle, X } from "lucide-react";
import "../styles/Toast.css";

const Toast = ({ message, type, onClose }) => {
  return (
    <div className={`toast ${type}`}>
      {type === "success" ? <CheckCircle size={22} /> : <XCircle size={22} />}

      <span>{message}</span>

      <button onClick={onClose}>
        <X size={18} />
      </button>
    </div>
  );
};

export default Toast;
