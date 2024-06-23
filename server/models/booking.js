import pool from '../config/dbConfig.js'
import General from '../fcts/General.js'

// Booking Schema
const bookingSchema =
    `
        CREATE TABLE IF NOT EXISTS Bookings (
            ID INT AUTO_INCREMENT PRIMARY KEY NOT NULL,
            TripId INT NOT NULL,
            PassengerId INT NOT NULL,
            Status INT NOT NULL,
            NumberOfPassengers INT NOT NULL,
            CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP() NOT NULL,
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

const tabName = 'Bookings'

const Booking = {
    get: async ({page, pageSize}) => {
        return new Promise(async (resolve, reject) => {
            const offset = page * pageSize;
            const query = `SELECT B.CreatedAt, B.Status as BookingStatus, 
                                T.DepartureCity, T.CityToArrive, T.DepartureDate, T.ArrivalDate, T.Price, T.Status as TripStatus,
                                V.Brand, V.Model, V.Type, V.YearOfRegistration, V.Capacity, UP.FirstName as PFirstName, UP.LastName as PLastName, UP.Avatar as PAvatar, UP.Email as PEmail, UP.CIN as PCIN,
                                UP.Sexe as PSexe, YEAR(NOW()) - YEAR(UP.BirthOfDate) - (DATE_FORMAT(NOW(), '%m%d') < DATE_FORMAT(UP.BirthOfDate,'%m%d')) AS PassengerAge,
                                UP.Nationality as PNationality, UP.PhoneNumber as PPhoneNumber, UD.FirstName as DFirstName, UD.LastName as DLastName, UD.Avatar as DAvatar, UD.CIN as DCIN,
                                UD.Sexe as DSexe, YEAR(NOW()) - YEAR(UD.BirthOfDate) - (DATE_FORMAT(NOW(), '%m%d') < DATE_FORMAT(UD.BirthOfDate,'%m%d')) AS DriverAge, UD.Nationality as DNationality, UD.PhoneNumber as DPhoneNumber
                                FROM Bookings B, Passengers P, Trips T, Vehicles V, Users UP, Drivers D, Passengers PD, Users UD 
                                WHERE B.TripId = T.ID AND T.VehicleId = V.ID AND B.PassengerId = P.ID AND T.DriverId = D.ID AND UP.ID = P.UserId AND PD.ID = D.PassengerId AND PD.UserId = UD.ID ORDER BY B.CreatedAt DESC LIMIT ?, ?`;
            pool.query(query, [offset, pageSize], (error, results) => {
                if(error) reject(error)
                resolve(results)
            })
        })
    },
    // get: async () => {
    //     return new Promise(async (resolve, reject) => {
    //         const query = `SELECT B.ID as BookingID, B.CreatedAt, B.Status as BookingStatus, 
    //                             T.ID as TripID, T.DepartureCity, T.CityToArrive, T.DepartureDate, T.ArrivalDate, T.NumberOfPlaces, T.Price, T.Description, T.Status as TripStatus, 
    //                             P.ID as PassengerID, UP.FirstName as PFirstName, UP.LastName as PLastName, UP.Avatar as PAvatar, UP.Email as PEmail, UP.CIN as PCIN, UP.PhoneNumber as PPhoneNumbe, 
    //                             T.driverId, UD.FirstName as DFirstName, UD.LastName as DLastName, UD.Avatar as DAvatar, UD.Email as DEmail, UD.CIN as DCIN, UD.PhoneNumber as DPhoneNumber 
    //                             FROM Bookings B, Passengers P, Trips T, Users UP, Drivers D, Passengers PD, Users UD 
    //                             WHERE B.TripId = T.ID AND B.PassengerId = P.ID AND T.DriverId = D.ID AND UP.ID = P.UserId AND PD.ID = D.PassengerId AND PD.UserId = UD.ID`;
    //         pool.query(query, (error, results) => {
    //             if(error) reject(error)
    //             resolve(results)
    //         })
    //     })
    // },
    add: async (booking) => {
        return General.add(tabName, booking)
    },
    findBy: async (col, value) => {
        return General.findBy(tabName, col, value)
    },
    count: async () => {
        return new Promise(async (resolve, reject) => {
            const query = 'SELECT count(*) FROM Bookings B, Passengers P, Trips T, Vehicles V, Users UP, Drivers D, Passengers PD, Users UD WHERE B.TripId = T.ID AND T.VehicleId = V.ID AND B.PassengerId = P.ID AND T.DriverId = D.ID AND UP.ID = P.UserId AND PD.ID = D.PassengerId AND PD.UserId = UD.ID'
            pool.query(query, (error, results) => {
                if (error) reject(error)
                resolve(results[0]['count(*)'])
            })
        })
    },
    countBy: async (col, value) => {
        return General.countBy(tabName, col, value)
    },
    update: async (data, tid) => {
        return General.update(tabName, data, tid)
    },
    delete: async(tid) => {
        return General.delete(tabName, tid)
    },
    Exist: async (tid, pid) => {
        return new Promise(async (resolve, reject) => {
            const query = 'SELECT ID, NumberOfPassengers FROM Bookings WHERE PassengerId = ? AND TripId = ?'
            pool.query(query, [pid, tid], (error, results) => {
                if (error) reject(error)
                // resolve(results[0].ID)
                resolve(results[0])
            })
    })
    },
}

export default Booking