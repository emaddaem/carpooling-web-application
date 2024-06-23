import pool from '../config/dbConfig.js'
import General from '../fcts/General.js'

// Review Schema
const reviewSchema =
    `
        CREATE TABLE IF NOT EXISTS Reviews (
            ID INT AUTO_INCREMENT PRIMARY KEY NOT NULL,
            PassengerId INT NOT NULL,
            TripId INT NOT NULL,
            Note INT NOT NULL,
            CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP() NOT NULL,
            CONSTRAINT fk_Trip_Review FOREIGN KEY (TripId) REFERENCES Trips(ID),
            CONSTRAINT fk_Passenger_Review FOREIGN KEY (PassengerId) REFERENCES Passengers(ID)
        )
    `

// Create table
pool.query(reviewSchema, (error, results, fields) => {
    if(error) {
        console.log('Review Table: ', error)
        return
    }
})

const tabName = 'Reviews'


const review = {
    add: async (review) => {
        return General.add(tabName, review)
    },
    hasPassengerRatedTrip : async (tid, pid) => {
        return new Promise(async (resolve, reject) => {
            const query = `SELECT COUNT(*) AS count FROM Reviews WHERE TripId = ? AND PassengerId = ?`
            pool.query(query, [tid, pid], (error, results) => {
                if (error) reject(error)
                // resolve(results[0].ID)
                resolve(results[0])
            })
    })
    },
    findBy: async (col, value) => {
        return General.findBy(tabName, col, value)
    },
    count: async () => {
        return new Promise(async (resolve, reject) => {
            const query = 'SELECT count(*) FROM Reviews B, Passengers P, Trips T, Vehicles V, Users UP, Drivers D, Passengers PD, Users UD WHERE B.TripId = T.ID AND T.VehicleId = V.ID AND B.PassengerId = P.ID AND T.DriverId = D.ID AND UP.ID = P.UserId AND PD.ID = D.PassengerId AND PD.UserId = UD.ID'
            pool.query(query, (error, results) => {
                if (error) reject(error)
                resolve(results[0]['count(*)'])
            })
        })
    },
    countBy: async (col, value) => {
        return General.countBy(tabName, col, value)
    },
    update: async (column, value, tid) => {
        return General.update(tabName, column, value, tid)
    },
    delete: async(tid) => {
        return General.delete(tabName, tid)
    },
    Exist: async (tid, pid) => {
        return new Promise(async (resolve, reject) => {
            const query = 'SELECT ID FROM Reviews WHERE PassengerId = ? AND TripId = ?'
            pool.query(query, [pid, tid], (error, results) => {
                if (error) reject(error)
                // resolve(results[0].ID)
                resolve(results[0])
            })
    })
    },
}

export default review