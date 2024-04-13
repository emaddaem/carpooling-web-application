import mysql from 'mysql'
import dotenv from  'dotenv'

dotenv.config()

//Connect db

const pool = mysql.createPool({
    host: process.env.HOST,
    user: process.env.USER,
    password: process.env.PASSWORD,
    database: process.env.DATABASE,
})

export default pool