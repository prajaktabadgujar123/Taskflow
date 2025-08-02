# TaskFlow - Kanban Task Management App

A modern, beautiful Kanban-style task management application built with React. TaskFlow helps you organize your work with an intuitive drag-and-drop interface and elegant design.

## 🏗️ Project Structure

```
taskflow/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Task.js         # Individual task component
│   │   ├── Column.js       # Kanban column component
│   │   ├── TaskModal.js    # Add/Edit task modal
│   │   └── index.js        # Component exports
│   ├── containers/         # Business logic containers
│   │   ├── Board.js        # Main board container
│   │   └── index.js        # Container exports
│   ├── hooks/              # Custom React hooks
│   │   └── useTaskManager.js # Task state management
│   ├── styles/             # Styled components
│   │   └── StyledComponents.js # All styled components
│   ├── App.js              # Main application component
│   ├── App.css             # Global styles
│   └── index.js            # React entry point
├── package.json            # Dependencies
└── README.md              # Documentation
```

## 🎯 Features

- **🎯 Kanban Board**: Organize tasks into columns (To Do, In Progress, Done)
- **🖱️ Drag & Drop**: Move tasks between columns with smooth drag-and-drop functionality
- **➕ Add Tasks**: Create new tasks with title, description, and priority levels
- **✏️ Edit Tasks**: Modify existing tasks with a clean modal interface
- **🗑️ Delete Tasks**: Remove tasks with a simple click
- **🎨 Beautiful UI**: Modern gradient design with glassmorphism effects
- **📱 Responsive**: Works perfectly on desktop and mobile devices
- **⚡ Fast**: Built with React 19 and optimized for performance

## 🧩 Component Architecture

### **Components** (`src/components/`)

- **Task.js**: Individual draggable task card with edit/delete actions
- **Column.js**: Droppable column container with task list
- **TaskModal.js**: Modal form for adding/editing tasks

### **Containers** (`src/containers/`)

- **Board.js**: Main board container handling drag & drop logic

### **Hooks** (`src/hooks/`)

- **useTaskManager.js**: Custom hook for task state management and CRUD operations

### **Styles** (`src/styles/`)

- **StyledComponents.js**: All styled-components for consistent theming

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd taskflow
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## 📁 Code Organization

### **Component Structure**

```javascript
// Clean imports using index files
import { Board } from "./containers";
import { TaskModal } from "./components";
import { AppContainer, Header } from "./styles/StyledComponents";
```

### **State Management**

```javascript
// Custom hook for task operations
const { columns, findTask, moveTask, addTask, updateTask, deleteTask } =
  useTaskManager();
```

### **Styled Components**

```javascript
// Centralized styling
export const Task = styled.div`
  background: white;
  border-radius: 8px;
  padding: 15px;
  // ... more styles
`;
```

## 🎨 Design System

### **Color Palette**

- **Primary**: `#667eea` (Purple gradient)
- **Secondary**: `#764ba2` (Dark purple)
- **High Priority**: `#ff6b6b` (Red)
- **Medium Priority**: `#ffd93d` (Yellow)
- **Low Priority**: `#6bcf7f` (Green)

### **Typography**

- **Title**: 2.5rem, bold
- **Subtitle**: 1.1rem, opacity 0.9
- **Column Title**: 1.2rem, semibold
- **Task Title**: 1rem, normal

### **Effects**

- **Glassmorphism**: `backdrop-filter: blur(10px)`
- **Gradients**: Linear gradient backgrounds
- **Shadows**: Subtle box-shadows for depth
- **Transitions**: Smooth 0.2s ease animations

## 🔧 Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## 🛠️ Technologies Used

- **React 19** - Modern React with hooks
- **Styled Components** - CSS-in-JS styling
- **@dnd-kit** - Drag and drop functionality
- **Lucide React** - Beautiful icons
- **Create React App** - Development environment

## 📋 Features in Detail

### Task Management

- Create tasks with title, description, and priority
- Edit existing tasks
- Delete tasks
- Move tasks between columns

### Priority Levels

- **High** (Red) - Urgent tasks
- **Medium** (Yellow) - Normal priority
- **Low** (Green) - Low priority

### Columns

- **To Do** - New tasks to be started
- **In Progress** - Tasks currently being worked on
- **Done** - Completed tasks

## 🎯 Benefits of This Structure

### **Maintainability**

- Separated concerns with clear folder structure
- Reusable components and hooks
- Centralized styling

### **Scalability**

- Easy to add new components
- Modular architecture
- Clean imports with index files

### **Developer Experience**

- Clear file organization
- Consistent naming conventions
- Easy to understand and modify

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Inspired by modern Kanban boards
- Built with love for productivity enthusiasts
- Designed for simplicity and efficiency
