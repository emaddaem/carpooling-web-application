import pool from '../config/dbConfig.js'
import General from '../fcts/General.js'

// Trip Schema
const tripSchema =
    `
        CREATE TABLE IF NOT EXISTS Trips (
            ID INT AUTO_INCREMENT PRIMARY KEY NOT NULL,
            DriverId INT NOT NULL,
            VehicleId INT NOT NULL,
            DepartureCity VARCHAR(50) NOT NULL,
            CityToArrive VARCHAR(50) NOT NULL,
            DepartureDate TIMESTAMP NOT NULL,
            ArrivalDate TIMESTAMP NOT NULL,
            NumberOfPlaces INT NOT NULL,
            Price NUMERIC(10,2) NOT NULL,
            Description text NOT NULL,
            Status INT NOT NULL,
            CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP() NOT NULL,
            CONSTRAINT fk_Vehicle_Trip FOREIGN KEY (VehicleId) REFERENCES Vehicles(ID),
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
    getTripsForAdmin: async ({page, pageSize}) => {
        return new Promise(async(resolve, reject) => {
            const offset = page * pageSize
            const query = `SELECT t.ID as TID, t.DepartureCity, t.CityToArrive, t.DepartureDate, t.ArrivalDate, t.NumberOfPlaces, t.Price, t.Status, p.ID,
                            u.LastName AS DLastName, u.Email AS DEmail, u.Avatar AS DAvatar, u.CIN AS DCIN, u.Nationality AS DNationality, u.Sexe AS DSexe, u.FirstName AS DFirstName,
                            YEAR(NOW()) - YEAR(u.BirthOfDate) - (DATE_FORMAT(NOW(), '%m%d') < DATE_FORMAT(u.BirthOfDate,'%m%d')) AS DAge, u.PhoneNumber AS DPhoneNumber, v.Brand,
                            v.Model, v.Type, v.YearOfRegistration, v.Capacity FROM Trips t JOIN Vehicles v ON t.VehicleId = v.ID JOIN Drivers d ON t.driverId = d.ID JOIN Passengers p
                            ON d.passengerId = p.ID JOIN Users u ON p.userId = u.ID ORDER BY TID LIMIT ?, ?`
            pool.query(query, [offset, pageSize], (error, result) => {
                if(error) reject(error)
                resolve(result)
            })
        })
    },
    getPassengersByTripID: async (TID) => {
        return new Promise(async(resolve, reject) => {
            const query = `SELECT p.ID as PID, FirstName, LastName, PhoneNumber, Sexe, Nationality, YEAR(NOW()) - YEAR(BirthOfDate) - (DATE_FORMAT(NOW(), '%m%d') < DATE_FORMAT(BirthOfDate,'%m%d')) AS Age, Avatar
                            FROM Trips t JOIN Bookings b ON t.ID = b.TripId JOIN Passengers p ON p.ID = b.PassengerId JOIN Users u ON u.ID = p.UserId WHERE t.ID = ?`
            pool.query(query, [TID], (error, result) => {
                if(error) reject(error)
                resolve(result)
            })
        })
    },
    // get: async () => {
    //     return new Promise(async(resolve, reject) => {
    //         const query = ` SELECT t.ID as TripId, DriverId, DepartureCity, CityToArrive, DATE_FORMAT(DepartureDate, '%d-%m-%Y') AS DepartureDateSeule,
    //         DATE_FORMAT(DepartureDate, '%H:%i') AS DepartureTimeSeule,
    //         DATE_FORMAT(ArrivalDate, '%d-%m-%Y') AS ArrivalDateSeule,
    //         DATE_FORMAT(ArrivalDate, '%H:%i') AS ArrivalTimeSeule, NumberOfPlaces, Price, Description, Status, p.ID, Languages, u.ID,FirstName, 
    //                         LastName, Email, PhoneNumber, Sexe, Avatar, CIN, Nationality, BirthOfDate FROM Trips t JOIN Drivers d ON t.driverId = d.ID JOIN Passengers p ON 
    //                         d.passengerId = p.ID JOIN Users u ON p.userId = u.ID`
    //         pool.query(query, (error, result) => {
    //             if(error) reject(error)
    //             resolve(result)
    //         })
    //     })
    // },
    get: async () => {
        return new Promise(async (resolve, reject) => {
            const query = `SELECT 
                              t.ID as TripId, 
                              DriverId, 
                              DepartureCity, 
                              CityToArrive, 
                              DATE_FORMAT(DepartureDate, '%d-%m-%Y') AS DepartureDateSeule,
                              DATE_FORMAT(DepartureDate, '%H:%i') AS DepartureTimeSeule,
                              DATE_FORMAT(ArrivalDate, '%d-%m-%Y') AS ArrivalDateSeule,
                              DATE_FORMAT(ArrivalDate, '%H:%i') AS ArrivalTimeSeule, 
                              NumberOfPlaces, 
                              Price, 
                              Description, 
                              Status, 
                              p.ID, 
                              Languages, 
                              u.ID,
                              FirstName, 
                              LastName, 
                              Email, 
                              PhoneNumber, 
                              Sexe, 
                              Avatar, 
                              CIN, 
                              Nationality, 
                              BirthOfDate,
                              IFNULL(AVG(r.Note), 0) AS DriverRating
                           FROM 
                              Trips t 
                              JOIN Drivers d ON t.DriverId = d.ID 
                              JOIN Passengers p ON d.PassengerId = p.ID 
                              JOIN Users u ON p.UserId = u.ID
                              LEFT JOIN Reviews r ON t.ID = r.TripId
                              Where t.Status = 0
                           GROUP BY 
                              t.ID, 
                              DriverId, 
                              DepartureCity, 
                              CityToArrive, 
                              DepartureDateSeule,
                              DepartureTimeSeule,
                              ArrivalDateSeule,
                              ArrivalTimeSeule, 
                              NumberOfPlaces, 
                              Price, 
                              Description, 
                              Status, 
                              p.ID, 
                              Languages, 
                              u.ID,
                              FirstName, 
                              LastName, 
                              Email, 
                              PhoneNumber, 
                              Sexe, 
                              Avatar, 
                              CIN, 
                              Nationality, 
                              BirthOfDate`
            pool.query(query, (error, result) => {
                if (error) reject(error);
                resolve(result);
            });
        });
    },
    // getOne: async (TripId) => {
    //     return new Promise(async(resolve, reject) => {
    //         const query = ` SELECT t.ID as TripId, t.DriverId, VehicleId, DepartureCity, CityToArrive, 
    //                         DATE_FORMAT(DepartureDate, '%d-%m-%Y') AS DepartureDateSeule,
    //                         DATE_FORMAT(DepartureDate, '%H:%i') AS DepartureTimeSeule,
    //                         DATE_FORMAT(ArrivalDate, '%d-%m-%Y') AS ArrivalDateSeule,
    //                         DATE_FORMAT(ArrivalDate, '%H:%i') AS ArrivalTimeSeule,
    //                         NumberOfPlaces, Price, Description, Status, p.ID as PassengerId, Languages, u.ID,FirstName, 
    //                         LastName, Email, PhoneNumber, Sexe, Avatar, CIN, Nationality, BirthOfDate, v.Brand, Model, Color FROM Trips t JOIN Drivers d ON t.driverId = d.ID JOIN Vehicles v ON v.ID = t.VehicleId JOIN Passengers p ON 
    //                         d.passengerId = p.ID JOIN Users u ON p.userId = u.ID
    //                         WHERE t.ID = ` + TripId
    //         pool.query(query, (error, result) => {
    //             if(error) reject(error)
    //             resolve(result)
    //         })
    //     })
    // },
    getOne: async (TripId) => {
        return new Promise(async (resolve, reject) => {
            const query = `SELECT 
                              t.ID as TripId, 
                              t.DriverId, 
                              VehicleId, 
                              DepartureCity, 
                              CityToArrive, 
                              DATE_FORMAT(DepartureDate, '%d-%m-%Y') AS DepartureDateSeule,
                              DATE_FORMAT(DepartureDate, '%H:%i') AS DepartureTimeSeule,
                              DATE_FORMAT(ArrivalDate, '%d-%m-%Y') AS ArrivalDateSeule,
                              DATE_FORMAT(ArrivalDate, '%H:%i') AS ArrivalTimeSeule,
                              NumberOfPlaces, 
                              Price, 
                              Description, 
                              Status, 
                              p.ID as PassengerId, 
                              Languages, 
                              u.ID as UserId,
                              FirstName, 
                              LastName, 
                              Email, 
                              PhoneNumber, 
                              Sexe, 
                              Avatar, 
                              CIN, 
                              Nationality, 
                              BirthOfDate, 
                              v.Brand, 
                              v.Model, 
                              v.Color,
                              IFNULL(AVG(r.Note), 0) AS DriverRating
                           FROM 
                              Trips t 
                              JOIN Drivers d ON t.DriverId = d.ID 
                              JOIN Vehicles v ON v.ID = t.VehicleId 
                              JOIN Passengers p ON d.PassengerId = p.ID 
                              JOIN Users u ON p.UserId = u.ID
                              LEFT JOIN Reviews r ON t.ID = r.TripId
                           WHERE 
                              t.ID = ?
                           GROUP BY 
                              t.ID, 
                              t.DriverId, 
                              VehicleId, 
                              DepartureCity, 
                              CityToArrive, 
                              DepartureDateSeule,
                              DepartureTimeSeule,
                              ArrivalDateSeule,
                              ArrivalTimeSeule,
                              NumberOfPlaces, 
                              Price, 
                              Description, 
                              Status, 
                              p.ID, 
                              Languages, 
                              u.ID,
                              FirstName, 
                              LastName, 
                              Email, 
                              PhoneNumber, 
                              Sexe, 
                              Avatar, 
                              CIN, 
                              Nationality, 
                              BirthOfDate, 
                              v.Brand, 
                              v.Model, 
                              v.Color`;
    
            pool.query(query, [TripId], (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(result);
                }
            });
        });
    },
    // LEFT JOIN Reviews r ON t.ID = r.TripId
    getDriverTrips: async (DriverId) => {
        return new Promise(async (resolve, reject) => {
            const query = `SELECT 
                              t.ID as TripId, 
                              t.DriverId, 
                              VehicleId, 
                              DepartureCity, 
                              CityToArrive, 
                              DATE_FORMAT(DepartureDate, '%d-%m-%Y') AS DepartureDateSeule,
                              DATE_FORMAT(DepartureDate, '%H:%i') AS DepartureTimeSeule,
                              DATE_FORMAT(ArrivalDate, '%d-%m-%Y') AS ArrivalDateSeule,
                              DATE_FORMAT(ArrivalDate, '%H:%i') AS ArrivalTimeSeule,
                              NumberOfPlaces, 
                              Price, 
                              Description, 
                              Status, 
                              p.ID as PassengerId, 
                              Languages, 
                              u.ID as UserId,
                              FirstName, 
                              LastName, 
                              Email, 
                              PhoneNumber, 
                              Sexe, 
                              Avatar, 
                              CIN, 
                              Nationality, 
                              BirthOfDate, 
                              v.Brand, 
                              v.Model, 
                              v.Color,
                              IFNULL(AVG(r.Note), 0) AS DriverRating
                           FROM
                              Trips t 
                              JOIN Drivers d ON t.DriverId = d.ID 
                              JOIN Vehicles v ON v.ID = t.VehicleId 
                              JOIN Passengers p ON d.PassengerId = p.ID 
                              JOIN Users u ON p.UserId = u.ID
                              LEFT JOIN Reviews r ON t.ID = r.TripId
                           WHERE 
                              d.ID = ? 
                           GROUP BY 
                              t.ID, 
                              t.DriverId, 
                              VehicleId, 
                              DepartureCity, 
                              CityToArrive, 
                              DepartureDateSeule,
                              DepartureTimeSeule,
                              ArrivalDateSeule,
                              ArrivalTimeSeule,
                              NumberOfPlaces, 
                              Price, 
                              Description, 
                              Status, 
                              p.ID, 
                              Languages, 
                              u.ID,
                              FirstName, 
                              LastName, 
                              Email, 
                              PhoneNumber, 
                              Sexe, 
                              Avatar, 
                              CIN, 
                              Nationality, 
                              BirthOfDate, 
                              v.Brand, 
                              v.Model, 
                              v.Color`;
    
            pool.query(query, [DriverId], (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(result);
                }
            });
        });
    },
    add: async (trip) => {
        return General.add(tabName, trip)
    },
    findBy: async (col, value) => {
        return General.findBy(tabName, col, value)
    },
    count: async () => {
        return new Promise(async (resolve, reject) => {
            const query = 'SELECT count(*) FROM Trips'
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
    }
}

export default Trip