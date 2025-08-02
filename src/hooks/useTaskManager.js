import { useState } from "react";

const useTaskManager = () => {
  const [columns, setColumns] = useState({
    todo: {
      id: "todo",
      title: "To Do",
      tasks: [
        {
          id: "1",
          title: "Design user interface",
          description: "Create wireframes and mockups for the new feature",
          priority: "high",
          createdAt: new Date().toISOString(),
        },
        {
          id: "2",
          title: "Set up development environment",
          description: "Install necessary tools and configure the workspace",
          priority: "medium",
          createdAt: new Date().toISOString(),
        },
        {
          id: "4",
          title: "Code review for API endpoints",
          description: "Review and test all API endpoints for the user module",
          priority: "medium",
          createdAt: new Date().toISOString(),
        },
      ],
    },
    inProgress: {
      id: "inProgress",
      title: "In Progress",
      tasks: [
        {
          id: "3",
          title: "Implement authentication",
          description: "Add user login and registration functionality",
          priority: "high",
          createdAt: new Date().toISOString(),
        },
      ],
    },
    done: {
      id: "done",
      title: "Done",
      tasks: [
        {
          id: "5",
          title: "Project setup",
          description:
            "Initialize the project structure and basic configuration",
          priority: "low",
          createdAt: new Date().toISOString(),
        },
      ],
    },
  });

  const findTask = (taskId) => {
    for (const column of Object.values(columns)) {
      const task = column.tasks.find((t) => t.id === taskId);
      if (task) return task;
    }
    return null;
  };

  const findColumnByTaskId = (taskId) => {
    for (const [columnId, column] of Object.entries(columns)) {
      if (column.tasks.find((t) => t.id === taskId)) {
        return columnId;
      }
    }
    return null;
  };

  const moveTask = (task, sourceColumnId, destinationColumnId) => {
    // Validate that both columns exist
    if (!columns[sourceColumnId] || !columns[destinationColumnId]) {
      return;
    }

    setColumns((prev) => {
      const newColumns = { ...prev };

      // Remove from source column
      newColumns[sourceColumnId].tasks = newColumns[
        sourceColumnId
      ].tasks.filter((t) => t.id !== task.id);

      // Add to destination column
      newColumns[destinationColumnId].tasks.push(task);

      return newColumns;
    });
  };

  const reorderTasks = (
    taskId,
    sourceColumnId,
    destinationColumnId,
    newIndex
  ) => {
    console.log(
      "Reordering task:",
      taskId,
      "from",
      sourceColumnId,
      "to",
      destinationColumnId,
      "at index:",
      newIndex
    );

    setColumns((prev) => {
      const newColumns = { ...prev };

      // Find the task to move
      const taskToMove = newColumns[sourceColumnId].tasks.find(
        (t) => t.id === taskId
      );
      if (!taskToMove) {
        console.log("Task not found in source column");
        return prev;
      }

      // Remove from source column
      newColumns[sourceColumnId].tasks = newColumns[
        sourceColumnId
      ].tasks.filter((t) => t.id !== taskId);

      // If moving within the same column, we need to adjust the index
      if (sourceColumnId === destinationColumnId) {
        // Find the original index
        const originalIndex = prev[sourceColumnId].tasks.findIndex(
          (t) => t.id === taskId
        );

        // Adjust the new index if the task was moved down
        if (originalIndex < newIndex) {
          newIndex -= 1;
        }
      }

      // Insert at the new position
      newColumns[destinationColumnId].tasks.splice(newIndex, 0, taskToMove);

      console.log("Task moved successfully");
      return newColumns;
    });
  };

  const addTask = (columnId, taskData) => {
    const newTask = {
      id: Date.now().toString(),
      ...taskData,
      createdAt: new Date().toISOString(),
    };

    setColumns((prev) => ({
      ...prev,
      [columnId]: {
        ...prev[columnId],
        tasks: [...prev[columnId].tasks, newTask],
      },
    }));
  };

  const updateTask = (taskId, taskData) => {
    setColumns((prev) => {
      const newColumns = { ...prev };
      for (const columnId in newColumns) {
        const taskIndex = newColumns[columnId].tasks.findIndex(
          (t) => t.id === taskId
        );
        if (taskIndex !== -1) {
          newColumns[columnId].tasks[taskIndex] = {
            ...newColumns[columnId].tasks[taskIndex],
            ...taskData,
          };
          break;
        }
      }
      return newColumns;
    });
  };

  const deleteTask = (taskId) => {
    console.log("deleteTask called with taskId:", taskId);

    setColumns((prev) => {
      const newColumns = { ...prev };
      let taskDeleted = false;

      for (const columnId in newColumns) {
        const originalLength = newColumns[columnId].tasks.length;
        newColumns[columnId].tasks = newColumns[columnId].tasks.filter(
          (t) => t.id !== taskId
        );

        if (newColumns[columnId].tasks.length < originalLength) {
          console.log(`Task ${taskId} deleted from column ${columnId}`);
          taskDeleted = true;
        }
      }

      if (!taskDeleted) {
        console.log(`Task ${taskId} not found in any column`);
      }

      return newColumns;
    });
  };

  const addColumn = (title) => {
    const newColumnId = `column_${Date.now()}`;
    const newColumn = {
      id: newColumnId,
      title: title,
      tasks: [],
    };

    setColumns((prev) => ({
      ...prev,
      [newColumnId]: newColumn,
    }));

    return newColumnId;
  };

  const renameColumn = (columnId, newTitle) => {
    if (!columns[columnId]) return;

    setColumns((prev) => ({
      ...prev,
      [columnId]: {
        ...prev[columnId],
        title: newTitle,
      },
    }));
  };

  const deleteColumn = (columnId) => {
    console.log("deleteColumn called with columnId:", columnId);
    console.log("Current columns:", Object.keys(columns));

    if (Object.keys(columns).length <= 1) {
      console.log("Cannot delete - only one column remaining");
      return; // Don't delete the last column
    }

    console.log("Deleting column:", columnId);
    setColumns((prev) => {
      const newColumns = { ...prev };
      delete newColumns[columnId];
      console.log("New columns after deletion:", Object.keys(newColumns));
      return newColumns;
    });
  };

  return {
    columns,
    findTask,
    findColumnByTaskId,
    moveTask,
    reorderTasks,
    addTask,
    updateTask,
    deleteTask,
    addColumn,
    renameColumn,
    deleteColumn,
  };
};

export default useTaskManager;
