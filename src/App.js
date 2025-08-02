import React, { useState } from "react";
import {
  AppContainer,
  Header,
  Title,
  Subtitle,
} from "./styles/StyledComponents";
import { Board } from "./containers";
import { TaskModal } from "./components";
import useTaskManager from "./hooks/useTaskManager";
import "./App.css";

function App() {
  const {
    columns,
    findTask,
    reorderTasks,
    addTask,
    updateTask,
    deleteTask,
    addColumn,
    renameColumn,
    deleteColumn,
  } = useTaskManager();

  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [activeColumn, setActiveColumn] = useState(null);

  const handleAddTask = (columnId) => {
    setActiveColumn(columnId);
    setEditingTask(null);
    setShowModal(true);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setActiveColumn(findColumnByTaskId(task.id));
    setShowModal(true);
  };

  const findColumnByTaskId = (taskId) => {
    for (const [columnId, column] of Object.entries(columns)) {
      if (column.tasks.find((t) => t.id === taskId)) {
        return columnId;
      }
    }
    return null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const taskData = {
      title: formData.get("title"),
      description: formData.get("description"),
      priority: formData.get("priority"),
    };

    if (editingTask) {
      // Update existing task
      updateTask(editingTask.id, taskData);
    } else {
      // Add new task
      addTask(activeColumn, taskData);
    }

    setShowModal(false);
    setEditingTask(null);
    setActiveColumn(null);
  };

  return (
    <AppContainer>
      <Header>
        <Title>TaskFlow</Title>
        <Subtitle>Organize your work with style</Subtitle>
      </Header>

      <Board
        columns={columns}
        editTask={handleEditTask}
        deleteTask={deleteTask}
        addTask={handleAddTask}
        reorderTasks={reorderTasks}
        findTask={findTask}
        addColumn={addColumn}
        renameColumn={renameColumn}
        deleteColumn={deleteColumn}
      />

      <TaskModal
        showModal={showModal}
        setShowModal={setShowModal}
        editingTask={editingTask}
        handleSubmit={handleSubmit}
      />
    </AppContainer>
  );
}

export default App;
