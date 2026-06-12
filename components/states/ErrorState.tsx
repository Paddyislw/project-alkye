import React from "react";

const ErrorState = ({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) => {
  return (
    <div className="text-center w-full flex items-center justify-center text-red-50 py-10">
      Error: {message}
      <button
        onClick={onRetry}
        className="ml-4 bg-black text-white rounded-full py-2.5 px-10 transition-all duration-200 hover:bg-gray-300 hover:text-black"
      >
        Retry
      </button>
    </div>
  );
};

export default ErrorState;
