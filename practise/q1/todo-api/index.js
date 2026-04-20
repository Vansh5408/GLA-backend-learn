const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const todosRouter = require('./routes/todos');

const app = express();
app.use(morgan('dev'));
app.use(cors());
app.use(express.json());

app.use('/todos', todosRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Todo API listening on port ${PORT}`));
