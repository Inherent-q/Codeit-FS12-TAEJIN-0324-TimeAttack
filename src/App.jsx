import "./App.css";
import { useState } from "react";

function App() {
  const [title, setTitle] = useState("");
  const [todos, setTodos] = useState([
    {
      id: "1",
      title: "할일1",
      completed: false,
      createdAt: new Date(),
    },
    {
      id: "2",
      title: "할일2",
      completed: false,
      createdAt: new Date(),
    },
  ]);
  return (
    <>
      <h1>Todo List</h1>
      <form
        onSubmit={function (e) {
          e.preventDefault();
          const newTodos = [
            ...todos,
            {
              id: Date.now(),
              title: title,
              completed: false,
              createdAt: new Date(),
            },
          ];
          setTodos(newTodos);
          setTitle("");
        }}
      >
        {/* <input>할 일 입력...</input> */}
        <input
          type="text"
          value={title}
          onChange={function (e) {
            setTitle(e.target.value);
          }}
        />
        <button type="submit">추가</button>
      </form>
      <ul>
        {todos.map(function (t) {
          return (
            <li key={t.id}>
              <div>{t.title}</div>
              <div>{t.createdAt.toLocaleString()}</div>
              <button
                onClick={function () {
                  const newTodos = todos.map(function (t1) {
                    if (t.id === t1.id) {
                      return { ...t1, completed: !t1.completed };
                    } else {
                      return t1;
                    }
                  });
                  setTodos(newTodos);
                }}
              >
                {t.completed === true ? "취소" : "완료"}
              </button>
              <button
                onClick={function () {
                  const newTodos = todos.filter(function (t2) {
                    if (t2.id === t.id) {
                      return false;
                    } else {
                      return true;
                    }
                  });
                  setTodos(newTodos);
                }}
              >
                삭제
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default App;
