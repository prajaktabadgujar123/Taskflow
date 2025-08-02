import React, { useState } from "react";
import { DndContext, closestCenter, DragOverlay } from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import {
  BoardContainer,
  Task as TaskStyled,
  TaskTitle,
  TaskDescription,
  TaskFooter,
  TaskPriority,
} from "../styles/StyledComponents";
import Column from "../components/Column";
import AddColumn from "../components/AddColumn";

const Board = ({
  columns,
  editTask,
  deleteTask,
  addTask,
  reorderTasks,
  findTask,
  addColumn,
  renameColumn,
  deleteColumn,
}) => {
  const [activeId, setActiveId] = useState(null);

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
    console.log("Drag started for task:", event.active.id);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveId(null);

    console.log("Drag ended - active:", active.id, "over:", over?.id);

    if (active.id !== over?.id && over?.id) {
      const activeTask = findTask(active.id);
      const sourceColumn = findColumnByTaskId(active.id);

      if (!activeTask || !sourceColumn) {
        console.log("Invalid task or source column");
        return;
      }

      // Check if dropping on a column or another task
      const isDroppingOnColumn = Object.keys(columns).includes(over.id);
      const destinationColumn = isDroppingOnColumn
        ? over.id
        : findColumnByTaskId(over.id);

      if (!destinationColumn || !columns[destinationColumn]) {
        console.log("Invalid destination column");
        return;
      }

      // Find the new index
      let newIndex;
      if (isDroppingOnColumn) {
        // Dropping on column - add to end
        newIndex = columns[destinationColumn].tasks.length;
      } else {
        // Dropping on another task - find its index
        const overTask = findTask(over.id);
        if (overTask) {
          newIndex = columns[destinationColumn].tasks.findIndex(
            (t) => t.id === overTask.id
          );
          if (newIndex === -1)
            newIndex = columns[destinationColumn].tasks.length;
        } else {
          newIndex = columns[destinationColumn].tasks.length;
        }
      }

      console.log(
        "Moving task:",
        activeTask.title,
        "from",
        sourceColumn,
        "to",
        destinationColumn,
        "at index:",
        newIndex
      );

      // Use reorderTasks for both reordering and moving
      reorderTasks(activeTask.id, sourceColumn, destinationColumn, newIndex);
    }
  };

  const findColumnByTaskId = (taskId) => {
    for (const [columnId, column] of Object.entries(columns)) {
      if (column.tasks.find((t) => t.id === taskId)) {
        return columnId;
      }
    }
    return null;
  };

  const activeTask = activeId ? findTask(activeId) : null;

  return (
    <DndContext
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      modifiers={[restrictToVerticalAxis]}
    >
      <BoardContainer>
        {Object.values(columns).map((column) => (
          <Column
            key={column.id}
            column={column}
            editTask={editTask}
            deleteTask={deleteTask}
            addTask={addTask}
            renameColumn={renameColumn}
            deleteColumn={deleteColumn}
            canDelete={Object.keys(columns).length > 1}
          />
        ))}
        <AddColumn addColumn={addColumn} />
      </BoardContainer>

      <DragOverlay>
        {activeTask ? (
          <TaskStyled>
            <TaskTitle>{activeTask.title}</TaskTitle>
            <TaskDescription>{activeTask.description}</TaskDescription>
            <TaskFooter>
              <TaskPriority className={activeTask.priority}>
                {activeTask.priority}
              </TaskPriority>
            </TaskFooter>
          </TaskStyled>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
};

export default Board;
