import React from "react";
import { useSelector } from "react-redux";

const ErrorModal = () => {
  const show = useSelector((state) => state.modal.showErrorModal);
  const message = useSelector((state) => state.modal.message);

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm text-center">
        <p className="text-red-600 font-semibold">{message}</p>
      </div>
    </div>
  );
};

export default ErrorModal;
