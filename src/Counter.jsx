import { useState, useCallback } from "react";
import ChildButton from "./ChildButton.jsx";
import styles from "./Counter.module.css";

function Counter() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("handleClick вызван");
    setCount((prev) => prev + 1);
  }, []);

  return (
    <div className={styles.counter}>
      <h2>Counter: {count}</h2>
      <ChildButton onClick={handleClick} label="Увеличить" />
    </div>
  );
}

export default Counter;