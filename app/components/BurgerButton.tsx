import React from "react";
import styles from "./BurgerButton.module.css";

interface BurgerButtonProps {
  open: boolean;
  onClick: () => void;
}

const BurgerButton: React.FC<BurgerButtonProps> = ({ open, onClick }) => (
  <button
    className={styles.burger}
    aria-label={open ? "Close navigation menu" : "Open navigation menu"}
    aria-expanded={open}
    aria-controls="mobile-nav"
    onClick={onClick}
    type="button"
  >
    <span style={{ transform: open ? "rotate(45deg) translate(5px, 5px)" : undefined }} />
    <span style={{ opacity: open ? 0 : 1 }} />
    <span style={{ transform: open ? "rotate(-45deg) translate(7px, -6px)" : undefined }} />
  </button>
);

export default BurgerButton;
