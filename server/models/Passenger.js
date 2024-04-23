import bcrypt from 'bcrypt'
import pool from '../config/dbConfig.js'
import User from './User.js'
import General from '../fcts/General.js'

// Passenger Schema
const passengerSchema =
    `
        CREATE TABLE IF NOT EXISTS Passengers (
            ID INT AUTO_INCREMENT PRIMARY KEY NOT NULL,
            UserId INT NOT NULL,
            CONSTRAINT fk_User_Passenger FOREIGN KEY (UserId) REFERENCES Users(ID)
        )
    `

// Create table
pool.query(passengerSchema, (error) => {
    if(error) {
        console.log('Passenger Table: ', error)
        return
    }
})

const Passenger = {
    get: async () => {
        return new Promise(async (resolve, reject) => {
            const queryUser = 'SELECT FirstName, LastName, Email, PhoneNumber, Nationality, Avatar, Sexe, CIN, BirthOfDate FROM Users u JOIN Passengers p ON p.UserId = u.ID'
            pool.query(queryUser, (error, results) => {
                if (error) reject(error)
                resolve(results)
            })
        })
    },
    create: async (ID) => {
        return new Promise(async (resolve, reject) => {
            const queryUser = 'INSERT INTO Passengers(userId) values(?)'
            pool.query(queryUser, ID, (error, results) => {
                if (error) reject(error)
                resolve(results.insertId)
            })
        })
    },
    findBy: async (col, value) => {
        return General.findBy('Passengers', col, value)
    },
    countBy: async (col, value) => {
        return General.countBy('Passengers', col, value)
    },
    login: async function ({ email, password }) {
        return new Promise(async (resolve, reject) => {
            const user = await User.findBy('Email', email)
            if(user[0]) {
                const {ID, Password} = user[0]
                const passenger = await this.findBy('userId', ID)
                if (passenger) {
                    const match = await bcrypt.compare(password, Password)
                    if (match) resolve(ID)
                    else reject('Password not matching !!')
                } else reject('Passenger not found !!')
            } else reject('User not found !!')
        })
    },
    update: async (user, uid) => {
        return General.update('Users', user, uid)
    },
    delete: async (pid) => {
        return General.delete('Passengers', pid)
    },
}

export default Passenger