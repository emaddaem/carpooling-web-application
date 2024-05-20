import pool from '../config/dbConfig.js'
import General from '../fcts/General.js'

// Vehicle Schema
const vehicleSchema =
    `
        CREATE TABLE IF NOT EXISTS Vehicles (
            ID INT AUTO_INCREMENT PRIMARY KEY NOT NULL,
            DriverId INT NOT NULL,
            Brand VARCHAR(255) NOT NULL,
            Model VARCHAR(255) NOT NULL,
            Type VARCHAR(255) NOT NULL,
            Color VARCHAR(255) NOT NULL,
            numberPlate VARCHAR(15) NOT NULL,
            YearOfRegistration INT NOT NULL,
            Capacity INT NOT NULL,
            CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP() NOT NULL,
            CONSTRAINT fk_Driver_Vehicle FOREIGN KEY (DriverId) REFERENCES Drivers(ID)
        )
    `

// Create table
pool.query(vehicleSchema, (error, results, fields) => {
    if(error) {
        console.log('Vehicle Table: ', error)
        return
    }
})

const Vehicle = {
    get: async () => {
        return General.get('Vehicles')
    },
    add: async (vehicle) => {
        return General.add('Vehicles', vehicle)
    },
    findBy: async (col, value) => {
        return General.findBy('Vehicles', col, value)
    },
    countBy: async (col, value) => {
        return General.countBy('Vehicles', col, value)
    },
    update: async (vehicle, vid) => {
        return General.update('Vehicles', vehicle, vid)
    },
    delete: async (vid) => {
        return General.delete('Vehicles', vid)
    }
}

export default Vehicle