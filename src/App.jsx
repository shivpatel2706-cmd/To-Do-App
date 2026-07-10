import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./css/Todo.css";

function App() {

  const [todos, setTodos] =
    useState(() => {

      const savedTodos =
        localStorage.getItem(
          "todos"
        );

      return savedTodos
        ? JSON.parse(
            savedTodos
          )
        : [];
    });

  const [filter, setFilter] =
    useState("All");

  /* ADD TODO */

  const addTodo = (
    text
  ) => {

    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false
    };

    setTodos([
      ...todos,
      newTodo
    ]);
  };

  /* DELETE */

  const deleteTodo = (
    id
  ) => {

    const updatedTodos =
      todos.filter(
        (todo) =>
          todo.id !== id
      );

    setTodos(
      updatedTodos
    );
  };

  /* COMPLETE */

  const toggleComplete =
    (id) => {

      const updatedTodos =
        todos.map(
          (todo) =>

            todo.id === id
              ? {
                  ...todo,
                  completed:
                    !todo.completed
                }
              : todo
        );

      setTodos(
        updatedTodos
      );
    };

  /* EDIT */

  const editTodo = (
    id,
    newText
  ) => {

    const updatedTodos =
      todos.map(
        (todo) =>

          todo.id === id
            ? {
                ...todo,
                text:
                  newText
              }
            : todo
      );

    setTodos(
      updatedTodos
    );
  };

  /* FILTER */

  const filteredTodos =
    todos.filter(
      (todo) => {

        if (
          filter ===
          "Completed"
        ) {
          return todo.completed;
        }

        if (
          filter ===
          "Active"
        ) {
          return !todo.completed;
        }

        return true;
      }
    );

  /* LOCAL STORAGE */

  useEffect(() => {

    localStorage.setItem(
      "todos",
      JSON.stringify(
        todos
      )
    );

  }, [todos]);

  return (
    <div className="app">

      <div className="todo-container">

        <h1>
          TaskFlow
        </h1>

        <p className="subtitle">
          Organize your
          day, one task
          at a time 🚀
        </p>

        {/* STATS */}

       <div className="task-stats">

  <div className="stat-card">

    <div className="stat-icon">
      📋
    </div>

    <div>
      <h3>
        {todos.length}
      </h3>

      <p>
        Total Tasks
      </p>
    </div>

  </div>

  <div className="stat-card completed-card">

    <div className="stat-icon">
      ✅
    </div>

    <div>
      <h3>
        {
          todos.filter(
            (todo) =>
              todo.completed
          ).length
        }
      </h3>
      <div className="progress-section">

  <div className="progress-info">

    <span>
      Progress
    </span>

    <span>
      {
        todos.length === 0
          ? 0
          : Math.round(
              (
                todos.filter(
                  (
                    todo
                  ) =>
                    todo.completed
                ).length /
                todos.length
              ) * 100
            )
      }%
    </span>

  </div>

  <div className="progress-bar">

    <div
      className="progress-fill"
      style={{
        width: `${
          todos.length === 0
            ? 0
            : Math.round(
                (
                  todos.filter(
                    (
                      todo
                    ) =>
                      todo.completed
                  ).length /
                  todos.length
                ) * 100
              )
        }%`
      }}
    ></div>

  </div>

</div>

      <p>
        Completed
      </p>
    </div>

  </div>

</div>

        {/* FILTERS */}

       <div className="filter-tabs">

  <button
    className={
      filter === "All"
        ? "active-filter"
        : ""
    }
    onClick={() =>
      setFilter("All")
    }
  >
    All
  </button>

  <button
    className={
      filter ===
      "Active"
        ? "active-filter"
        : ""
    }
    onClick={() =>
      setFilter(
        "Active"
      )
    }
  >
    Active
  </button>

  <button
    className={
      filter ===
      "Completed"
        ? "active-filter"
        : ""
    }
    onClick={() =>
      setFilter(
        "Completed"
      )
    }
  >
    Completed
  </button>

</div>

        <TodoForm
          addTodo={
            addTodo
          }
        />

        <TodoList
          todos={
            filteredTodos
          }
          deleteTodo={
            deleteTodo
          }
          toggleComplete={
            toggleComplete
          }
          editTodo={
            editTodo
          }
        />

      </div>

    </div>
  );
}

export default App;