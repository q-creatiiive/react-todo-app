import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";

// Importing icons for action buttons

import CheckIcon from "@mui/icons-material/Check";
import IconButton from "@mui/material/IconButton";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";

import { useContext, useState } from "react";
import { TodosContext } from "../contexts/todosContext";
import { ToastContext } from "../contexts/ToastContext";

// DIALOG IMPORTS
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { Update } from "@mui/icons-material";

export default function Todo({ todo, showDelete, showUpdate }) /* props*/ {
  const [updatedTodo, setUpdatedTodo] = useState({
    title: todo.title,
    details: todo.details,
  });
  const { todos, setTodos } = useContext(TodosContext);
  const { showHideToast } = useContext(ToastContext);

  //EVENT HANDLERS
  function handleCheckClick() {
    const updatedTodos = todos.map((t) => {
      if (t.id == todo.id) {
        t.isCompleted = !t.isCompleted;
      }
      return t;
    });
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos)); // يحفظ علامة الصح اذا سويتها عند المهمه وسويت ريفرش مايختفي الصح
    showHideToast("تم التعديل بنجاح ")
  }

  function handleDeleteClick() {
    showDelete(todo);
  }

  function handleUpdateClick() {
    showUpdate(todo);
  }

  // ==== EVENT HANDLERS ====
  return (
    <>
      <Card
        className="todo-card"
        sx={{ minWidth: 275, background: "#D5B79FFF", marginTop: "20px" }}
      >
        <CardContent>
          <Grid container spacing={2}>
            <Grid size={8}>
              <Typography
                gutterBottom
                variant="h5"
                sx={{
                  textAlign: "right",
                  textDecoration: todo.isCompleted ? "line-through" : "none",
                }}
              >
                {todo.title}
              </Typography>

              <Typography gutterBottom variant="h6" sx={{ textAlign: "right" }}>
                {todo.details}
              </Typography>
            </Grid>

            {/* Action Buttons */}

            <Grid
              size={4}
              display="flex"
              justifyContent="space-around"
              alignItems="center"
            >
              <IconButton
                onClick={() => {
                  handleCheckClick();
                }}
                className="icon-button"
                aria-label="complete"
                style={{
                  color: todo.isCompleted ? "#FBEAEA" : "#C75B39",
                  background: todo.isCompleted ? "#C75B39" : "#FBEAEA",
                  border: "3px solid #C75B39",
                }}
              >
                <CheckIcon />
              </IconButton>
              {/*===CHECK ICON BUTTON ===*/}

              {/*UPDATE BUTTON */}
              <IconButton
                onClick={handleUpdateClick}
                className="icon-button"
                aria-label="edit"
                style={{
                  color: "#442D1C",
                  background: "#FBEAEA",
                  border: "3px solid #C75B39",
                }}
              >
                <ModeEditOutlineOutlinedIcon />
              </IconButton>

              {/* == UPDATE BUTTON  == */}

              {/* DELETE BUTTON */}
              <IconButton
                className="icon-button"
                aria-label="delete"
                style={{
                  color: "#442D1C",
                  background: "#FBEAEA",
                  border: "3px solid #442D1C",
                }}
                onClick={handleDeleteClick}
              >
                <DeleteOutlineOutlinedIcon />
              </IconButton>
              {/*=== DELETE BUTTON === */}
            </Grid>
            {/* == ACTION BUTTONS == */}
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
