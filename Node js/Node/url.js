const express = require("express");
const app = express();

app.use(express.json());

let todos = [];

app.post("/todos", (req, res) => {
    const { task } = req.body;

    if (!task) {
        return res.status(400).json({ error: "Task is required" });
    }

    todos.push({ task });
    res.status(201).json({ message: "Task added", todos });
});


app.get("/todos", (req, res) => {
    res.json(todos);
});


app.put("/todos/:index", (req, res) => {
    const index = parseInt(req.params.index);
    const { task } = req.body;

    if (index < 0 || index >= todos.length) {
        return res.status(404).json({ error: "Invalid index" });
    }

    if (!task) {
        return res.status(400).json({ error: "Task is required" });
    }

    todos[index] = { task };
    res.json({ message: "Task replaced", todos });
});


app.patch("/todos/:index", (req, res) => {
    const index = parseInt(req.params.index);
    const { task } = req.body;

    if (index < 0 || index >= todos.length) {
        return res.status(404).json({ error: "Invalid index" });
    }

    if (task) {
        todos[index].task = task;
    }

    res.json({ message: "Task updated", todos });
});


app.delete("/todos/:index", (req, res) => {
    const index = parseInt(req.params.index);

    if (index < 0 || index >= todos.length) {
        return res.status(404).json({ error: "Invalid index" });
    }

    todos.splice(index, 1);
    res.json({ message: "Task deleted", todos });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
