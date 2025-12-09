import React from "react";
import { FiX } from "react-icons/fi";

const Modal = ({ children, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm z-5z0"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-lg"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
      <FiX
        className="absolute top-4 right-4 cursor-pointer text-3xl text-white hover:text-black"
        onClick={onClose}
      />
    </div>
  );
};

export default Modal;
