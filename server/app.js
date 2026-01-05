require('dotenv').config()
const express = require('express')
const { connectDB } = require('./config/db');
const eventRouter = require('./routes/event.routes');

connectDB()

const port = process.env.PORT

const app = express();

app.use(express.json());

app.use("/api/v3/app/events", eventRouter);

app.listen(port, () => {
    console.log(`Server running on port http://localhost:${port}`)
})
