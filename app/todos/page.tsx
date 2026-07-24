"use client";
import { useEffect, useState } from "react";
import CreateTodo from "./_components/CreateTodo";
import TodoList from "./_components/TodoList";
type Todo = {
  id: string;
  taskName: string;
  isCompleted: boolean;
};
const TodoPage = () => {
const [todos, setTodos] = useState<Todo[]>([]);

useEffect(() => {
  const savedTodos = localStorage.getItem("todos");

  if (savedTodos) {
    setTodos(JSON.parse(savedTodos));
  }
}, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editedTask, setEditedTask] = useState("");
  const handleUpdateTask = (id: string, taskName: string) => {
    setEditingId(id);
    setEditedTask(taskName);
  };

  const handleSaveTask = () => {
    if (!editingId) return;
    setTodos((prev) =>
      prev.map((item) =>
        item.id === editingId ? { ...item, taskName: editedTask } : item,
      ),
    );
    setEditedTask("");
    setEditingId(null);
  };
  const handleDeleteTask = (id: string) => {
    setTodos((prev) => {
      return prev.filter((item) => item.id !== id);
    });
  };

  const handleCompleted = (id: string) => {
    setTodos((prev) => {
      return prev.map((item) =>
        item.id === id ? { ...item, isCompleted: !item.isCompleted } : item,
      );
    });
  };

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-xl bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-3xl font-bold text-center mb-6">Create Tasks</h1>

        <div className="space-y-4">
          {/* Todo Item */}
          <TodoList
            todos={todos}
            onDelete={handleDeleteTask}
            onUpdate={handleUpdateTask}
            isCompletedFun={handleCompleted}
            editingId={editingId}
            editedTask={editedTask}
            setEditedTask={setEditedTask}
            onSave={handleSaveTask}
          />
          <CreateTodo setTodos={setTodos} />
        </div>
      </div>
    </main>
  );
};

export default TodoPage;
