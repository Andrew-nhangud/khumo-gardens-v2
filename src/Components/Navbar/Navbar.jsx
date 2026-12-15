import "./Navbar.css";
import { useState } from "react";

export const Navbar = () => {
  const [hide, setHide] = useState(false);
  const handleChange = () => {
    setHide((preHide) => !preHide);
  };

  return (
    <div>
      {hide && (
        <ul>
          <li>About</li>
          <li>Expriences</li>
          <li>Gallery</li>
          <li>Visit</li>
        </ul>
      )}
      <button onClick={handleChange}>{hide ? "close" : " open"}</button>
    </div>
  );
};
