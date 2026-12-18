
import { CheckCircle, X } from "lucide-react";
import "../styles/Toast.css";

const Toast = ({ message, type, onClose }) => {
  return (
    <div className={`toast ${type}`}>
      <CheckCircle size={22} />
      <span>{message}</span>

      <button onClick={onClose}>
        <X size={18} />
      </button>
    </div>
  );
};

export default Toast;
