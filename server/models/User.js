import bcrypt from 'bcrypt'
import pool from '../config/dbConfig.js'
import General from '../fcts/General.js'

// User Schema
const userSchema =
    `
        CREATE TABLE IF NOT EXISTS Users (
            ID INT AUTO_INCREMENT PRIMARY KEY NOT NULL,
            FirstName VARCHAR(255) NOT NULL,
            LastName VARCHAR(255)  NOT NULL,
            Email VARCHAR(255) UNIQUE NOT NULL,
            Password VARCHAR(255) NOT NULL,
            PhoneNumber VARCHAR(15)  NOT NULL,
            Sexe VARCHAR(10)  NOT NULL,
            Avatar text  NOT NULL,
            CIN VARCHAR(10)  NOT NULL,
            Nationality VARCHAR(50) NOT NULL,
            BirthOfDate VARCHAR(10)  NOT NULL
        );
    `

// Create table
pool.query(userSchema, (error, results, fields) => {
    if(error) {
        console.log('User Table: ', error)
        return
    }
})

const tabName = 'Users'

const User = {
    create: async (user) => {
        return new Promise(async (resolve, reject) => {
            const salt = await bcrypt.genSalt()
            user.Password = await bcrypt.hash(user.Password, salt)
            const queryUser = `INSERT INTO Users SET ?`
            pool.query(queryUser, user, (error, results) => {
                if (error) reject(error)
                resolve(results.insertId)
            })
        })
    },
    findBy: async (col, value) => {
        return General.findBy(tabName, col, value)
    },
    countBy: async (col, value) => {
        return General.countBy(tabName, col, value)
    }
}

export default User