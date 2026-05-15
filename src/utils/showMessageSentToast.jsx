import toast from "react-hot-toast";
import "../styles/messageSentToast.css";

export const showMessageSentToast = () => {
  toast.custom(
    (t) => (
      <div
        className={`message-sent-toast ${
          t.visible ? "message-sent-toast--show" : ""
        }`}
      >
        <div className="message-sent-toast__caret" aria-hidden="true" />
        <div className="message-sent-toast__content">
          <span className="message-sent-toast__icon" aria-hidden="true">
            <i className="fa-solid fa-check" />
          </span>
          <span className="message-sent-toast__text">message sent successfully</span>
        </div>
      </div>
    ),
    {
      toasterId: "message",
      duration: 3500,
      id: "message-sent-toast",
    }
  );
};

