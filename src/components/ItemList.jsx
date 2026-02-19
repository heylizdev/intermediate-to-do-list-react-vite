import TodoItem from "./todoItem";

function ItemList({ toDoList, removeToDo, toggleToDo }) {
  return (
    <div>
      <ul>
        {toDoList.map((toDo, index) => (
          <TodoItem
            key={index}
            toDo={toDo}
            removeToDo={() => removeToDo(index)}
            toggleToDo={() => toggleToDo(index)}
          />
        ))}
      </ul>
    </div>
  );
}

export default ItemList;
