import React, { createContext, useCallback, useContext, useRef, useState } from "react";

const ToastContext = createContext(() => {});

// Short on-page message, used instead of browser popups
export const ToastProvider = ({ children }) => {
  const [message, setMessage] = useState("");
  const timer = useRef();

  const show = useCallback((text) => {
    clearTimeout(timer.current);
    setMessage(text);
    timer.current = setTimeout(() => setMessage(""), 3000);
  }, []);

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div aria-live="polite" className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] pointer-events-none">
        {message && <p className="bg-ink text-white text-sm px-5 py-3 rounded-control shadow-lg">{message}</p>}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);
