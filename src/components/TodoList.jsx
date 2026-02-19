import useTodoList from "../hooks/useToDoList";
import Form from "./Form";
import ItemList from "./ItemList";

function TodoList() {
  const { toDoList, addToDo, removeToDo, toggleToDo } = useTodoList();
  return (
    <div>
      <h2>To Do List</h2>
      <Form addToDo={addToDo} />
      <ItemList
        toDoList={toDoList}
        removeToDo={removeToDo}
        toggleToDo={toggleToDo}
      />
    </div>
  );
}

export default TodoList;
