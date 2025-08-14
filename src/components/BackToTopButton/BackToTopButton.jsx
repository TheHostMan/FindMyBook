import { useEffect, useState } from "react";
import "./BackToTopButton.css";
import Button from "@components/Button";

export default function BackToTopButton({ children }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="back-to-top">
      {isVisible && (
        <Button
          activeCssClass="back-to-top-button"
          svgMode="empty"
          onHandleButtonEvent={scrollToTop}
        >
          ↑ {children}
        </Button>
      )}
    </div>
  );
}
