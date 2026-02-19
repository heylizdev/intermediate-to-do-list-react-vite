import { create } from "zustand";
//store del contador
const useTodoListStore = create((set) => ({
  toDoList: [],
  //funcion para agregar una tarea a la lista
  addToDo: (toDo) => set((state) => ({ toDoList: [...state.toDoList, toDo] })),
  //funcion para eliminar una tarea de la lista por su indice
  removeToDo: (index) =>
    set((state) => ({
      toDoList: state.toDoList.filter((_, i) => i !== index),
    })),
  //funcion para marcar una tarea como completada o no completada
  toggleToDo: (index) =>
    set((state) => ({
      toDoList: state.toDoList.map((toDo, i) =>
        i === index ? { ...toDo, completed: !toDo.completed } : toDo,
      ),
    })),
}));

export default useTodoListStore;
