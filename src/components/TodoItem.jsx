function TodoItem({ toDo, removeToDo, toggleToDo }) {
  return (
    <li>
      <span
        style={{
          textDecoration: toDo.completed ? "line-through" : "none",
          cursor: "pointer",
        }}
        onClick={toggleToDo}
      >
        {toDo.text}
      </span>
      <button onClick={removeToDo}>Eliminar</button>
    </li>
  );
}

export default TodoItem;
