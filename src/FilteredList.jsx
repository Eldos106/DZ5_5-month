import { useState, useMemo, useCallback } from "react";
import styles from "./FilteredList.module.css";

function FilteredList() {
  const [users, setUsers] = useState([
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
    { id: 3, name: "Charlie" }
  ]);
  const [filter, setFilter] = useState("");

  const filteredUsers = useMemo(() => {
    console.log("Фильтрация выполнена");
    return users.filter((u) => u.name.toLowerCase().includes(filter.toLowerCase()));
  }, [users, filter]);

  const addUser = useCallback(() => {
    console.log("addUser вызван");
    setUsers((prev) => [
      ...prev,
      { id: prev.length + 1, name: `User${prev.length + 1}` }
    ]);
  }, []);

  return (
    <div className={styles.listContainer}>
      <h2 className={styles.listTitle}>Список пользователей</h2>
      <input
        type="text"
        placeholder="Фильтр по имени"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className={styles.input}
      />
      <ul>
        {filteredUsers.map((u) => (
          <li key={u.id}>{u.name}</li>
        ))}
      </ul>
      <button onClick={addUser} className={styles.addButton}>
        Добавить пользователя
      </button>
    </div>
  );
}

export default FilteredList;
