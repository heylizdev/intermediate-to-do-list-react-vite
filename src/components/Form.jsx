import { useState } from "react";

function Form({ addToDo }) {
  //estado local para el valor del input
  const [inputValue, setInputValue] = useState("");
  //funcion para manejar el submit del formulario
  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      addToDo({ text: inputValue, completed: false });
      setInputValue("");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Agregar tarea"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button type="submit">Agregar</button>
    </form>
  );
}

export default Form;
