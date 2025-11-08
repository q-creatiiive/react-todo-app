import logo from "./logo.svg";
import "./App.css";
import TodoList from "./Components/TodoList";
import { createTheme } from "@mui/material/styles";
import { ThemeProvider } from "@mui/material/styles";
import { TodosContext } from "./contexts/todosContext";
import { v4 as uuidv4 } from "uuid";
import { useState } from "react";
import MySnackBar from "./Components/MySnackBar";
import { ToastProvider } from "./contexts/ToastContext";

const theme = createTheme({
  typography: {
    fontFamily: ["Amiri-Regular"],
  },
  palette: {
    primary: {
      main: "#CD6842",
    },
  },
});

const initialTodos = [
  {
    id: uuidv4(),
    title: " قراءة كتاب",
    details: "انهاء قراءة كتاب ألف شمس ساطعة",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: " إنهاء مشروع رياكت ",
    details: "رفع المشروع ",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "Online Shooping",
    details: " in 8:00PM",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "Coding",
    details: "4 Hours",
    isCompleted: false,
  },
];

function App() {
  const [todos, setTodos] = useState(initialTodos);


  return (
    <ThemeProvider theme={theme}>
      <ToastProvider>
        <div
          className="App"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: "#442D1C",
            height: "100vh",
            direction: "rtl",
          }}
        >
         
          <TodosContext.Provider value={{ todos, setTodos }}>
            <TodoList />
          </TodosContext.Provider>
        </div>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
