import pool from '../config/dbConfig.js'
import General from '../fcts/General.js'

// Driver Schema
const driverSchema =
    `
        CREATE TABLE IF NOT EXISTS Drivers (
            ID INT AUTO_INCREMENT PRIMARY KEY NOT NULL,
            Languages TEXT,
            PassengerId INT NOT NULL,
            CONSTRAINT fk_Passenger_Driver FOREIGN KEY (PassengerId) REFERENCES Passengers(ID)
        )
    `

// Create table
pool.query(driverSchema, (error) => {
    if(error) {
        console.log('Driver Table: ', error)
        return
    }
})

const Driver = {
    get: async () => {
        return new Promise(async (resolve, reject) => {
            const query = 'SELECT * FROM Drivers D JOIN Passengers P ON D.PassengerId = P.ID JOIN Users U ON P.UserId = U.ID'
            pool.query(query, (error, results) => {
                if (error) reject(error)
                resolve(results)
            })
        })
    },
    create: async (pid) => {
        return new Promise(async (resolve, reject) => {
            const query = 'INSERT INTO Drivers(PassengerId) values(?)'
            pool.query(query, pid, (error, results) => {
                if (error) reject(error)
                resolve(results.insertId)
            })
        })
    },
    findBy: async (col, value) => {
        return General.findBy('Drivers', col, value)
    },
    countBy: async (col, value) => {
        return General.countBy('Drivers', col, value)
    },
}
export default Driver