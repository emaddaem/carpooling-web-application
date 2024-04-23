import pool from '../config/dbConfig.js'
import General from '../fcts/General.js'

// Trip Schema
const tripSchema =
    `
        CREATE TABLE IF NOT EXISTS Trips (
            ID INT AUTO_INCREMENT PRIMARY KEY NOT NULL,
            DriverId INT NOT NULL,
            CityDepart VARCHAR(50) NOT NULL,
            CityArrive VARCHAR(50) NOT NULL,
            DepartDate VARCHAR(50) NOT NULL,
            ArriveDate VARCHAR(50) NOT NULL,
            NomberOfPlace INT  NOT NULL,
            Price NUMERIC NOT NULL,
            Description text NOT NULL,
            Status VARCHAR(25)  NOT NULL,
            CONSTRAINT fk_Driver_Trip FOREIGN KEY (DriverId) REFERENCES Drivers(ID)
        )
    `

// Create table
pool.query(tripSchema, (error) => {
    if(error) {
        console.log('Trip Table: ', error)
        return
    }
})

const tabName = 'Trips'

const Trip = {
    get: async () => {
        return new Promise(async(resolve, reject) => {
            const query = 'SELECT t.*, p.ID, Languages, u.ID,FirstName, LastName, Email, PhoneNumber, Sexe, Avatar, CIN, Nationality, BirthOfDate FROM Trips t JOIN Drivers d ON t.driverId = d.ID JOIN Passengers p ON d.passengerId = p.ID JOIN Users u ON p.userId = u.ID'
            pool.query(query, (error, result) => {
                if(error) reject(error)
                resolve(result)
            })
        })
    },
    add: async (trip) => {
        return General.add(tabName, trip)
    },
    findBy: async (col, value) => {
        return General.findBy(tabName, col, value)
    },
    countBy: async (col, value) => {
        return General.countBy(tabName, col, value)
    },
    update: async (data, tid) => {
        return General.update(tabName, data, tid)
    },
    delete: async(tid) => {
        return General.delete(tabName, tid)
    }
}

export default Trip