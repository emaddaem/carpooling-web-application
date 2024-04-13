import pool from '../config/dbConfig.js'
import General from '../fcts/General.js'

// Vehicle Schema
const vehicleSchema =
    `
        CREATE TABLE IF NOT EXISTS Vehicles (
            ID INT AUTO_INCREMENT PRIMARY KEY NOT NULL,
            PassengerId INT  NOT NULL,
            Marque VARCHAR(255) NOT NULL,
            Modele VARCHAR(255)  NOT NULL,
            Type VARCHAR(255) NOT NULL,
            Color VARCHAR(255) NOT NULL,
            PlaqueImmatriculation VARCHAR(15)  NOT NULL,
            YearImmatriculation INT  NOT NULL,
            Capacity INT  NOT NULL,
            CONSTRAINT fk_Passenger_Vehicle FOREIGN KEY (PassengerId) REFERENCES Passengers(ID)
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