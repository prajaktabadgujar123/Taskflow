import React from "react";
import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import Task from "./Task";
import ColumnHeader from "./ColumnHeader";
import { Column as ColumnStyled, TaskList } from "../styles/StyledComponents";

const Column = ({
  column,
  editTask,
  deleteTask,
  addTask,
  renameColumn,
  deleteColumn,
  canDelete = true,
}) => {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  return (
    <ColumnStyled
      ref={setNodeRef}
      className={isOver ? "dropping" : ""}
      style={{
        border: isOver ? "2px solid #667eea" : "2px solid transparent",
        background: isOver
          ? "rgba(255, 255, 255, 0.98)"
          : "rgba(255, 255, 255, 0.95)",
        transform: isOver ? "scale(1.02)" : "scale(1)",
        transition: "all 0.2s ease",
      }}
    >
      <ColumnHeader
        column={column}
        addTask={addTask}
        renameColumn={renameColumn}
        deleteColumn={deleteColumn}
        canDelete={canDelete}
      />

      <SortableContext
        items={column.tasks.map((task) => task.id)}
        strategy={verticalListSortingStrategy}
      >
        <TaskList>
          {column.tasks.map((task) => (
            <Task
              key={task.id}
              task={task}
              editTask={editTask}
              deleteTask={deleteTask}
            />
          ))}
        </TaskList>
      </SortableContext>
    </ColumnStyled>
  );
};

export default Column;
