import pool from '../config/dbConfig.js'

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