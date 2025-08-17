import React from "react";
import styles from "./ChildButton.module.css";

const ChildButton = React.memo(({ onClick, label }) => {
  console.log("ChildButton render");
  return (
    <button onClick={onClick} className={styles.button}>
      {label}
    </button>
  );
});

export default ChildButton;