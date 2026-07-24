"use client";
import { Button } from "@/components/ui/button";
import { Check, Pencil, Trash2, X } from "lucide-react";
import { useState } from "react";
interface TodoProps {
  id: string;
  taskName: string;
  isCompleted: boolean;
  handleDeleteTask: (id: string) => void;
  isCompletedFun: (id: string) => void;
  onUpdate: (id: string, taskName: string) => void;
  editingId: string | null;
  editedTask: string;
  setEditedTask: React.Dispatch<React.SetStateAction<string>>;
  onSave: () => void;
}
const TodoItem = ({
  id,
  taskName,
  isCompleted,
  handleDeleteTask,
  isCompletedFun,
  onUpdate,
  editingId,
  editedTask,
  setEditedTask,
  onSave,
}: TodoProps) => {
  const Icon = isCompleted ? X : Check;
  return (
    <main>
      <div className="flex items-center justify-between border rounded-lg p-4">
        <div>
          {editingId === id ? (
            <input
              value={editedTask}
              onChange={(e) => setEditedTask(e.target.value)}
              className="border rounded px-2 py-1"
            />
          ) : (
            <h2
              className={`text-lg font-semibold ${
                isCompleted ? "line-through text-gray-500" : ""
              }`}
            >
              {taskName}
            </h2>
          )}

          <p
            className={`text-sm ${
              isCompleted ? "text-green-500 line-through" : "text-red-500"
            }`}
          >
            {isCompleted ? "Completed" : "Uncompleted"}
          </p>
        </div>

        <div className="flex items-center gap-3 text-xl">
          <Icon
            onClick={() => isCompletedFun(id)}
            className={`w-5 h-5 cursor-pointer ${
              isCompleted ? "text-red-500" : "text-green-500 "
            }`}
          />

          {editingId === id ? (
            <Button onClick={onSave}>Save</Button>
          ) : (
            <Pencil
              className="w-5 h-5 cursor-pointer text-blue-500"
              onClick={() => onUpdate(id, taskName)}
            />
          )}
          <Trash2
            className="w-5 h-5 cursor-pointer text-red-500"
            onClick={() => handleDeleteTask(id)}
          />
        </div>
      </div>
    </main>
  );
};

export default TodoItem;
