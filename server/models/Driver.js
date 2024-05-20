import pool from '../config/dbConfig.js'
import General from '../fcts/General.js'

// Driver Schema
const driverSchema =
    `
        CREATE TABLE IF NOT EXISTS Drivers (
            ID INT AUTO_INCREMENT PRIMARY KEY NOT NULL,
            PassengerId INT NOT NULL,
            Languages TEXT,
            CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP() NOT NULL,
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
    getDriversForAdmin: async ({page, pageSize}) => {
        const offset = page * pageSize
        return new Promise(async (resolve, reject) => {
            const query = `SELECT D.ID as DID, Avatar, FirstName, LastName, Email, PhoneNumber, CIN, Sexe, Nationality, D.CreatedAt,
            YEAR(NOW()) - YEAR(BirthOfDate) - (DATE_FORMAT(NOW(), '%m%d') < DATE_FORMAT(BirthOfDate,'%m%d')) AS Age, count(V.ID) as countVehicles
            FROM Drivers D, Passengers P, Users U, Vehicles V WHERE D.PassengerId = P.ID AND P.UserId = U.ID AND V.DriverId = D.ID GROUP BY DID, Avatar, FirstName,
            LastName, Email, PhoneNumber, CIN, Sexe, Nationality, Age, CreatedAt ORDER BY D.CreatedAt LIMIT ?, ?`
            pool.query(query, [offset, pageSize], (error, results) => {
                if (error) reject(error)
                resolve(results)
            })
        })
    },
    getVehiclesByDriverID: async (DID) => {
        return new Promise(async(resolve, reject) => {
            const query = `SELECT v.ID as VID, Brand, Model, Type, Color, YearOfRegistration, Capacity, numberPlate, V.CreatedAt FROM Drivers d, Vehicles v WHERE V.DriverId = D.ID AND V.DriverId = ?`
            pool.query(query, [DID], (error, result) => {
                if(error) reject(error)
                resolve(result)
            })
        })
    },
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
    add: async (driver) => {
        return General.add('Drivers', driver);
    },
    findBy: async (col, value) => {
        return General.findBy('Drivers', col, value)
    },
    countBy: async (col, value) => {
        return General.countBy('Drivers', col, value)
    },
    count: async () => {
        return new Promise(async (resolve, reject) => {
            const query = 'SELECT count(*) FROM Drivers D, Passengers P, Users U WHERE D.PassengerId = P.ID AND P.UserId = U.ID'
            pool.query(query, (error, results) => {
                if (error) reject(error)
                resolve(results[0]['count(*)'])
            })
        })
    },
}
export default Driver