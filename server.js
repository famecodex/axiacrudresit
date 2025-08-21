const express = require('express')
const connectDB = require('./config/db')
const itemRoutes = require('./routes/itemRoutes')

require("dotenv").config()
connectDB()

const app = express()

app.use(express.json()) // Middleware to parse JSON bodies
app.use(express.urlencoded({ extended: true })) // Middleware to parse URL-encoded bodies

app.use("/api", itemRoutes)

const port = process.env.PORT



app.listen(port, console.log(`Server is running on http://localhost:${port}`));
