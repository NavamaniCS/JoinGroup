import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";

export default function ThreeDotMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  return (
    <div className="dot-wrapper" ref={ref}>
      <button className="dot-btn" onClick={() => setOpen(!open)}>
        ⋮
      </button>

      {open && (
        <div className="dot-menu">
          <Link to="/">Home</Link>
          <Link to="/add-group">Add Group</Link>
          <Link to="/telegram">Telegram</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/contact">Contact</Link>
        </div>
      )}
    </div>
  );
}
