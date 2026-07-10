function TodoList({
  todos,
  deleteTodo,
  toggleComplete,
  editTodo
}) {

  const handleEdit = (
    todo
  ) => {

    const updatedText =
      prompt(
        "Edit task:",
        todo.text
      );

    if (
      updatedText &&
      updatedText.trim() !==
        ""
    ) {
      editTodo(
        todo.id,
        updatedText
      );
    }
  };

  /* EVENT DELEGATION */

  const handleButtons =
    (e, todo) => {

      const action =
        e.target.dataset.action;

      if (
        action ===
        "complete"
      ) {
        toggleComplete(
          todo.id
        );
      }

      if (
        action ===
        "edit"
      ) {
        handleEdit(
          todo
        );
      }

      if (
        action ===
        "delete"
      ) {
        deleteTodo(
          todo.id
        );
      }
    };

  return (
    <div className="todo-list">

      {todos.length ===
      0 ? (

        <div className="empty-task">

          <div className="empty-icon">
            📝
          </div>

          <h3>
            No Tasks Yet
          </h3>

          <p>
            Add your first
            task and stay
            productive 🚀
          </p>

        </div>

      ) : (

        todos.map(
          (todo) => (

            <div
              className="todo-item"
              key={todo.id}
            >

              <span
                className={
                  todo.completed
                    ? "completed"
                    : ""
                }
              >
                {todo.text}
              </span>

              <div
                className="buttons"
                onClick={(e) =>
                  handleButtons(
                    e,
                    todo
                  )
                }
              >

                <button
                  data-action="complete"
                >
                  {todo.completed
                    ? "↺ Undo"
                    : "✓ Done"}
                </button>

                <button
                  data-action="edit"
                >
                  Edit
                </button>

                <button
                  data-action="delete"
                >
                  Delete
                </button>

              </div>

            </div>
          )
        )

      )}

    </div>
  );
}

export default TodoList;