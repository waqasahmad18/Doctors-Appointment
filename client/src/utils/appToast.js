import toast from "react-hot-toast";

const toastOpts = {
  duration: 3500,
  style: {
    fontSize: "15px",
    padding: "12px 20px",
    maxWidth: "420px",
  },
};

export const showSuccess = (message, id) => {
  toast.success(message, { ...toastOpts, id: id || message });
};

export const showError = (message, id) => {
  toast.error(message, { ...toastOpts, id: id || message });
};
