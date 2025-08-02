import React, { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Edit3, Trash2 } from "lucide-react";
import {
  Task as TaskStyled,
  TaskTitle,
  TaskDescription,
  TaskFooter,
  TaskPriority,
  TaskActions,
  ActionButton,
} from "../styles/StyledComponents";
import ConfirmDialog from "./ConfirmDialog";

const Task = ({ task, editTask, deleteTask }) => {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const handleDelete = (e) => {
    e.preventDefault();
    e.stopPropagation();
    e.nativeEvent.stopImmediatePropagation();
    console.log("Delete task clicked for:", task.id, task.title);
    setShowDeleteDialog(true);
  };

  const handleEdit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    e.nativeEvent.stopImmediatePropagation();
    console.log("Edit task clicked for:", task.id, task.title);
    editTask(task);
  };

  const confirmDelete = () => {
    console.log("Task deletion confirmed, calling deleteTask");
    deleteTask(task.id);
  };

  // Separate the drag area from the action buttons
  return (
    <>
      <TaskStyled
        ref={setNodeRef}
        style={style}
        className={isDragging ? "dragging" : ""}
      >
        {/* Drag area - only this part is draggable */}
        <div
          {...attributes}
          {...listeners}
          style={{
            cursor: isDragging ? "grabbing" : "grab",
            opacity: isDragging ? 0.5 : 1,
            transform: isDragging ? "rotate(5deg)" : "rotate(0deg)",
            transition: "all 0.2s ease",
          }}
        >
          <TaskTitle>{task.title}</TaskTitle>
          <TaskDescription>{task.description}</TaskDescription>
          <TaskFooter>
            <TaskPriority className={task.priority}>
              {task.priority}
            </TaskPriority>
          </TaskFooter>
        </div>

        {/* Action buttons - completely separate from drag area */}
        <div
          style={{
            position: "absolute",
            top: "10px",
            right: "10px",
            zIndex: 1000,
            pointerEvents: "auto",
            opacity: isDragging ? 0 : 1,
            transition: "opacity 0.2s ease",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <TaskActions>
            <ActionButton
              onClick={handleEdit}
              style={{
                pointerEvents: "auto",
                background: "rgba(255,255,255,0.9)",
                border: "1px solid #e0e0e0",
              }}
            >
              <Edit3 size={14} />
            </ActionButton>
            <ActionButton
              onClick={handleDelete}
              style={{
                pointerEvents: "auto",
                background: "rgba(255,255,255,0.9)",
                border: "1px solid #e0e0e0",
                color: "#ff6b6b",
              }}
            >
              <Trash2 size={14} />
            </ActionButton>
          </TaskActions>
        </div>
      </TaskStyled>

      <ConfirmDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={confirmDelete}
        title="Delete Task"
        message={`Are you sure you want to delete "${task.title}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />
    </>
  );
};

export default Task;
