import useTodoListStore from "../zustand/toDoListSore";

const useTodoList = () => {
  //seleccionar cada estado y función del store
  const toDoList = useTodoListStore((state) => state.toDoList);
  const addToDo = useTodoListStore((state) => state.addToDo);
  const removeToDo = useTodoListStore((state) => state.removeToDo);
  const toggleToDo = useTodoListStore((state) => state.toggleToDo);

  return { toDoList, addToDo, removeToDo, toggleToDo };
};

export default useTodoList;
