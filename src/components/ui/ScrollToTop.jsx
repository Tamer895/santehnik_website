import React, { useState, useEffect } from "react";
import { ChevronUp } from "lucide-react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  // Следим за прокруткой
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  // Функция скролла
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {visible && (
        <button
          onClick={scrollToTop}
          className="fixed cursor-pointer bottom-6 right-6 z-50 p-4 rounded-full shadow-lg bg-[var(--primary-color)] text-white hover:bg-[var(--primary-color)]/90 transition-all duration-300"
        >
          <ChevronUp className="w-6 h-6" />
        </button>
      )}
    </>
  );
}
