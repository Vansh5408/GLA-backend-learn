# Todo API

Simple in-memory Todo REST API built with Node.js and Express.

Run:

```bash
cd practise/q1/todo-api
npm install
npm start
```

Dev (auto-restart):

```bash
npm run dev
```

Endpoints:

- `GET /todos` — list all todos
- `GET /todos/:id` — get a specific todo
- `POST /todos` — create todo: `{ "title": "Task" }`
- `PUT /todos/:id` — update todo fields
- `DELETE /todos/:id` — delete a todo

Notes:

- Data is stored in-memory; restarting the server clears todos.
