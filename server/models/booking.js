import pool from '../config/dbConfig.js'
import General from '../fcts/General.js'

// Booking Schema
const bookingSchema =
    `
        CREATE TABLE IF NOT EXISTS Bookings (
            ID INT AUTO_INCREMENT PRIMARY KEY NOT NULL,
            TripId INT NOT NULL,
            PassengerId INT NOT NULL,
            BookingDate VARCHAR(255) NOT NULL,
            Status VARCHAR(255)  NOT NULL,
            CONSTRAINT fk_Trip_Booking FOREIGN KEY (TripId) REFERENCES Trips(ID),
            CONSTRAINT fk_Passenger_Booking FOREIGN KEY (PassengerId) REFERENCES Passengers(ID)
        )
    `

// Create table
pool.query(bookingSchema, (error, results, fields) => {
    if(error) {
        console.log('Booking Table: ', error)
        return
    }
})

const tabName = 'Booking'

const Booking = {
    get: async () => {
        return new Promise(async (resolve, reject) => {
            const query = 'SELECT * FROM Bookings B JOIN Trips T ON B.TripId = T.ID JOIN Passengers P ON B.PassengerId = P.ID'
            pool.query(query, (error, results) => {
                if(error) reject(error)
                resolve(results)
            })
        })
    },
    add: async (booking) => {
        return General.add(tabName, booking)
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

export default Booking