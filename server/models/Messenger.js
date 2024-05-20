import pool from '../config/dbConfig.js'

// Message Schema
const messageSchema =
    `
        CREATE TABLE IF NOT EXISTS Messages (
            ID INT AUTO_INCREMENT PRIMARY KEY NOT NULL,
            PassengerId INT NOT NULL,
            DriverId INT NOT NULL,
            Content TEXT NOT NULL,
            CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP() NOT NULL,
            CONSTRAINT fk_Driver_Message FOREIGN KEY (DriverId) REFERENCES Drivers(ID),
            CONSTRAINT fk_Passenger_Message FOREIGN KEY (PassengerId) REFERENCES Passengers(ID)
        )
    `

// Create table
pool.query(messageSchema, (error, results, fields) => {
    if(error) {
        console.log('Message Table: ', error)
        return
    }
})