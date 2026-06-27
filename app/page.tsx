"use client";

import { useEffect, useState } from "react";

type Todo = {
  id: number;
  title: string;
  date: string;
  done: boolean;
};

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);

  const [title, setTitle] = useState("");

  useEffect(() => {
    fetchTodos();
  }, []);

  async function fetchTodos() {
    const res = await fetch("/api/todo");
    const data = await res.json();

    setTodos(data);
  }

  async function addTodo() {
    if (!title.trim()) {
      return;
    }
  
    const res = await fetch("/api/todo", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
      }),
    });
  
    if (res.ok) {
      setTitle("");
      fetchTodos();
    }
  }

  async function deleteTodo(id: number) {
    const res = await fetch(`/api/todo/${id}`, {
      method: "DELETE",
    });
  
    if (res.ok) {
      fetchTodos();
    }
  }

  return (
    <main style={{ padding: "30px" }}>
      <h1>Todo一覧</h1>

      <input
  type="text"
  value={title}
  onChange={(e) => setTitle(e.target.value)}
  placeholder="Todoを入力"
  />

<button onClick={addTodo}>
  追加
</button>

{todos.map((todo) => (
  <div key={todo.id}>
    {todo.title}

    <button onClick={() => deleteTodo(todo.id)}>
      削除
    </button>
  </div>
))}
    </main>
  );
} 