import { useState } from "react";

function TodoForm({
  addTodo
}) {

  const [input, setInput] =
    useState("");

  const handleSubmit = (
    e
  ) => {

    e.preventDefault();

    if (
      input.trim() === ""
    ) {
      alert(
        "Task cannot be empty!"
      );
      return;
    }

    addTodo(input);

    setInput("");
  };

  return (
    <form
      className="todo-form"
      onSubmit={
        handleSubmit
      }
    >

      <input
        type="text"
        placeholder="Add a task..."
        value={input}
        onChange={(e) =>
          setInput(
            e.target.value
          )
        }
      />

      <button type="submit">
        Add Task
      </button>

    </form>
  );
}

export default TodoForm;