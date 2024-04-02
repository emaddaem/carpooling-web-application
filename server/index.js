import express from 'express'
import bodyParser from 'body-parser'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import mongoose from 'mongoose'
import dotenv from 'dotenv'


/* Envirenement variables */
dotenv.config()

/* Configurations */
const app = express()
app.use(express.json())
app.use(bodyParser.json())
app.use(morgan('common'))
app.use(cors())
app.use(helmet())
app.use(helmet.crossOriginResourcePolicy({ policy: 'cross-origin' }))

/* Routes */
app.get('/', (req, res) => {
    res.send("Hello")
})

/* Mongoose setup */
const Port = process.env.PORT || 9000
mongoose
    .connect(process.env.MONGO_URL)
    .then(() => {
        app.listen(Port, () => console.log(`Server running on port ${Port}`))
    })
    .catch((error) => console.log(error + ' did not connected !!'))