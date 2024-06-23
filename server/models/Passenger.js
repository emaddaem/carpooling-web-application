import pool from '../config/dbConfig.js'
import General from '../fcts/General.js'

// Passenger Schema
const passengerSchema =
    `
        CREATE TABLE IF NOT EXISTS Passengers (
            ID INT AUTO_INCREMENT PRIMARY KEY NOT NULL,
            UserId INT NOT NULL,
            CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP() NOT NULL,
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
    get: async ({page, pageSize}) => {
        const offset = page * pageSize;
        return new Promise(async (resolve, reject) => {
            const queryUser = `
                SELECT u.ID, FirstName, LastName, Email, PhoneNumber, Nationality, Avatar, Sexe, CIN,
                YEAR(NOW()) - YEAR(BirthOfDate) - (DATE_FORMAT(NOW(), '%m%d') < DATE_FORMAT(BirthOfDate,'%m%d')) AS age,
                COUNT(b.ID) AS nbBookings FROM Users u JOIN Passengers p ON p.UserId = u.ID LEFT JOIN Bookings b ON b.PassengerId = p.ID 
                GROUP BY u.ID, FirstName, LastName, Email, PhoneNumber, Nationality, Avatar, Sexe, CIN, age ORDER BY nbBookings DESC LIMIT ?, ?
            `
            pool.query(queryUser, [offset, pageSize], (error, results) => {
                if (error) reject(error)
                resolve(results)
            })
        })
    },
    create: async (ID) => {
        return new Promise(async (resolve, reject) => {
            const queryUser = 'INSERT INTO Passengers(UserId) values(?)'
            pool.query(queryUser, ID, (error, results) => {
                if (error) reject(error)
                resolve(results.insertId)
            })
        })
    },
    findBy: async (col, value) => {
        return General.findBy('Passengers', col, value)
    },
    count: async () => {
        return new Promise(async (resolve, reject) => {
            const query = 'SELECT count(*) FROM Users u JOIN Passengers p ON p.UserId = u.ID LEFT JOIN Bookings b ON b.PassengerId = p.ID'
            pool.query(query, (error, results) => {
                if (error) reject(error)
                resolve(results[0]['count(*)'])
            })
        })
    },
    countBy: async (col, value) => {
        return General.countBy('Passengers', col, value)
    },
    update: async (user, uid) => {
        return General.update('Users', user, uid)
    },
    delete: async (pid) => {
        return General.delete('Passengers', pid)
    },
    getPassengerInfo: async (pid) => {
        return new Promise(async (resolve, reject) => {
            const query = `
            SELECT
                u.FirstName, LastName, Email, PhoneNumber, Nationality, Avatar, Sexe, CIN, BirthOfDate, 
                d.ID as DriverId, d.Languages
            FROM Users u
            JOIN Passengers p ON p.UserId = u.ID
            LEFT JOIN Drivers d ON d.PassengerId = p.ID
            WHERE p.ID = ?`
            pool.query(query, [pid], (error, results) => {
                if (error) reject(error)
                resolve(results)
            })
        })
    },
}

export default Passenger