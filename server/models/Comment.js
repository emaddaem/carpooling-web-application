import pool from '../config/dbConfig.js'

// Comment Schema
const commentSchema =
    `
        CREATE TABLE IF NOT EXISTS Comments (
            ID INT AUTO_INCREMENT PRIMARY KEY NOT NULL,
            PassengerId INT NOT NULL,
            DriverId INT NOT NULL,
            Content TEXT NOT NULL,
            CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP() NOT NULL,
            CONSTRAINT fk_Driver_Comment FOREIGN KEY (DriverId) REFERENCES Drivers(ID),
            CONSTRAINT fk_Passenger_Comment FOREIGN KEY (PassengerId) REFERENCES Passengers(ID)
        )
    `

// Create table
pool.query(commentSchema, (error, results, fields) => {
    if(error) {
        console.log('Comment Table: ', error)
        return
    }
})