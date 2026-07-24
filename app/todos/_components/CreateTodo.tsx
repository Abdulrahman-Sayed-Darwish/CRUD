"use client";
import { Button } from "@/components/ui/button";
import { SetStateAction, useState } from "react";

const CreateTodo = ({
  setTodos,
}: {
  setTodos: React.Dispatch<
    SetStateAction<
      {
        id: string;
        taskName: string;
        isCompleted: boolean;
      }[]
    >
  >;
}) => {
  const [task, setTask] = useState("");

  const handleCreateTask = () => {
    if (!task.trim()) return;

    setTodos((prev) => {
      return [
        ...prev,
        { id: crypto.randomUUID(), taskName: task, isCompleted: false },
      ];
    });
    setTask("");
  };
  return (
    <div className="flex gap-3">
      <input
        type="text"
        placeholder="Add Task..."
        className="flex-1 rounded-md border border-slate-300 px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <Button
        onClick={handleCreateTask}
        className="h-10 bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-md transition-colors cursor-pointer"
      >
        Create
      </Button>
    </div>
  );
};

export default CreateTodo;
