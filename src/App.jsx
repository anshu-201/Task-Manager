import { TaskProvider } from "./context/TaskContext";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  return (
    <TaskProvider>
      <div className="app">   {/* ❗ ye zaroor hona chahiye */}
        <ThemeToggle />
        <TaskInput />
        <TaskList />
      </div>
    </TaskProvider>
  );
}

export default App;