import Counter from "./Counter";
import FilteredList from "./FilteredList";
import styles from "./App.module.css";

function App() {
  return (
    <div className={styles.app}>
      <h1 className={styles.title}>React Hooks Demo</h1>
      <Counter />
      <FilteredList />
    </div>
  );
}

export default App;