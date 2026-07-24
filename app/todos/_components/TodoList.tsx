import TodoItem from "./TodoItem";

const TodoList = ({
  todos,
  onDelete,
  isCompletedFun,
  onUpdate,
  editingId,
  editedTask,
  setEditedTask,
  onSave,
}: {
  todos: {
    id: string;
    taskName: string;
    isCompleted: boolean;
  }[];
  onDelete: (id: string) => void;
  isCompletedFun: (id: string) => void;
  onUpdate: (id: string, taskName: string) => void;
  editingId: string | null;
  editedTask: string;
  setEditedTask: React.Dispatch<React.SetStateAction<string>>;
  onSave: () => void;
}) => {
  return (
    <div>
      {todos.map((item) => (
        <TodoItem
          key={item.id}
          id={item.id}
          taskName={item.taskName}
          isCompleted={item.isCompleted}
          handleDeleteTask={onDelete}
          isCompletedFun={isCompletedFun}
          onUpdate={onUpdate}
          editingId={editingId}
          editedTask={editedTask}
          setEditedTask={setEditedTask}
          onSave={onSave}
        />
      ))}
    </div>
  );
};

export default TodoList;
