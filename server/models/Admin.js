import pool from '../config/dbConfig.js'
import General from '../fcts/General.js'
import User from './User.js'

// Admin Schema
const adminSchema =
    `
        CREATE TABLE IF NOT EXISTS Admins (
            ID INT AUTO_INCREMENT PRIMARY KEY NOT NULL,
            UserId INT NOT NULL,
            LastLogOut TIMESTAMP,
            CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP() NOT NULL,
            CONSTRAINT fk_User_Admin FOREIGN KEY (UserId) REFERENCES Users(ID)
        )
    `

// Create table
pool.query(adminSchema, (error) => {
    if(error) {
        console.log('Admin Table: ', error)
        return
    }
})

const Admin = {
    get: async ({aid}) => {
        return new Promise(async (resolve, reject) => {
            const query = 'SELECT u.*, a.LastLogOut FROM Users u, Admins a WHERE a.UserId = u.ID AND a.ID = ?'
            pool.query(query, [aid], (error, results) => {
                if (error) reject(error)
                resolve(results[0])
            })
        })
    },
    updateAttrLastLogOut: async (data, aid) => {
        return General.update('Admins', data, aid)
    },
    findBy: async (col, value) => {
        return General.findBy('Admins', col, value)
    },
    login: async function ({ email, password }) {
        return new Promise(async (resolve, reject) => {
            const user = await User.findBy('Email', email)
            const {ID, Email, Password} = user[0]
            const passenger = await this.findBy('ID', ID)
            if (passenger) {
                const match = await bcrypt.compare(password, Password)
                if (match) resolve(Email)
                else reject('Password not matching !!')
            } else reject('User not found !!')
        })
    },
    dashboard: async () => {
        return new Promise(async (resolve, reject) => {
            const myDashboard = {}
            const querySelectTinyItems = `SELECT
            (SELECT COUNT(*)
                FROM Bookings b, Trips t
                    WHERE b.TripId = t.ID
                        AND b.Status = 1
                        AND t.Status = 1
                        AND YEAR(b.CreatedAt) = YEAR(CURRENT_DATE())
                        AND MONTH(b.CreatedAt) = MONTH(NOW())) AS BookingApprovedThisMonth,
            (SELECT COUNT(*)
                FROM Bookings b, Trips t
                    WHERE b.TripId = t.ID
                        AND b.Status = 1
                        AND t.Status = 1
                        AND YEAR(b.CreatedAt) = YEAR(CURRENT_DATE())
                        AND MONTH(b.CreatedAt) = MONTH(NOW()) - 1) AS BookingApprovedPreviousMonth,
            (SELECT COUNT(*)
                FROM Trips
                    WHERE YEAR(CreatedAt) = YEAR(CURRENT_DATE())
                        AND MONTH(CreatedAt) = MONTH(NOW())) AS CreatedTripsThisMonth,
            (SELECT COUNT(*)
                FROM Trips
                    WHERE YEAR(CreatedAt) = YEAR(CURRENT_DATE())
                        AND MONTH(CreatedAt) = MONTH(NOW()) - 1) AS CreatedTripsPreviousMonth,
            (SELECT COUNT(*)
                FROM Passengers
                    WHERE YEAR(CreatedAt) = YEAR(CURRENT_DATE())
                        AND MONTH(CreatedAt) = MONTH(NOW())) AS PassengersAddedThisMonth,
            (SELECT COUNT(*)
                FROM Passengers
                    WHERE YEAR(CreatedAt) = YEAR(CURRENT_DATE())
                        AND MONTH(CreatedAt) = MONTH(NOW()) - 1) AS PassengersAddedPreviousMonth,
            (SELECT SUM((t.Price * 25) / 100)
                FROM Bookings b, Trips t
                WHERE b.TripId = t.ID AND  b.Status = 1 AND  t.Status = 1
                    AND YEAR(t.CreatedAt) = YEAR(CURRENT_DATE())
                    AND MONTH(t.CreatedAt) = MONTH(NOW())) AS RevenueThisMonth,
            (SELECT SUM((t.Price * 25) / 100)
                FROM Bookings b, Trips t
                WHERE b.TripId = t.ID AND  b.Status = 1 AND  t.Status = 1
                    AND YEAR(t.CreatedAt) = YEAR(CURRENT_DATE())
                    AND MONTH(t.CreatedAt) = MONTH(NOW()) - 1) AS RevenuePreviousMonth,
            (SELECT COUNT(*)
                FROM Users u, Passengers p
                    WHERE p.UserId = u.ID
                            AND YEAR(p.CreatedAt) = YEAR(CURRENT_DATE())) AS UsersAddedThisYear,
            (SELECT COUNT(*)
                FROM Trips
                    WHERE YEAR(CreatedAt) = YEAR(CURRENT_DATE())) AS TripsCreatedThisYear,
            (SELECT SUM(t.Price)
                FROM Bookings b, Trips t
                WHERE b.TripId = t.ID AND  b.Status = 1 AND  t.Status = 1
                    AND YEAR(t.CreatedAt) = YEAR(CURRENT_DATE())) AS RevenueTotalThisYear,
            (SELECT SUM(t.Price)
                FROM Bookings b, Trips t
                WHERE b.TripId = t.ID AND  b.Status = 1 AND  t.Status = 1
                    AND YEAR(t.CreatedAt) = YEAR(CURRENT_DATE()) - 1) AS RevenueTotalPreviousYear;`;
            const queryPieChartTrips = `SELECT
            SUM(CASE WHEN Status = -1 THEN 1 ELSE 0 END) as Cancel,
            SUM(CASE WHEN Status = 0 THEN 1 ELSE 0 END) as Pending,
            SUM(CASE WHEN Status = 1 THEN 1 ELSE 0 END) as 'To End'
                FROM Trips
                    WHERE YEAR(CreatedAt) = YEAR(CURRENT_DATE());`;
            const queryPieChartUsers = `SELECT 
            (SELECT COUNT(*)
                FROM Users u, Passengers p
                    WHERE p.UserId = u.ID
                        AND YEAR(p.CreatedAt) = YEAR(CURRENT_DATE())) AS Passengers,            
            (SELECT COUNT(*)
                FROM Users u, Passengers p, Drivers d
                    WHERE p.UserId = u.ID
                        AND d.PassengerId = p.ID
                        AND YEAR(p.CreatedAt) = YEAR(CURRENT_DATE())) as Drivers;`;
            const queryBarChartRevenue = `SELECT 
                years.year AS Yearly,
                CASE months.month
                WHEN 1 THEN 'Jan'
                WHEN 2 THEN 'Feb'
                WHEN 3 THEN 'Mar'
                WHEN 4 THEN 'Apr'
                WHEN 5 THEN 'May'
                WHEN 6 THEN 'Jun'
                WHEN 7 THEN 'Jul'
                WHEN 8 THEN 'Aug'
                WHEN 9 THEN 'Sep'
                WHEN 10 THEN 'Oct'
                WHEN 11 THEN 'Nov'
                WHEN 12 THEN 'Dec'
                END AS Monthly,
                COALESCE(SUM(t.Price), 0.00) AS TotalMonth
                FROM 
                    (SELECT YEAR(CreatedAt) AS year FROM Trips GROUP BY year) AS years
                CROSS JOIN
                    (SELECT 1 AS month UNION SELECT 2 UNION SELECT 3 UNION SELECT 4 
                        UNION SELECT 5 UNION SELECT 6 UNION SELECT 7 UNION SELECT 8 
                        UNION SELECT 9 UNION SELECT 10 UNION SELECT 11 UNION SELECT 12) AS months
                LEFT JOIN 
                    Trips t ON YEAR(t.CreatedAt) = years.year AND MONTH(t.CreatedAt) = months.month
                LEFT JOIN 
                    Bookings b ON b.TripId = t.ID AND b.Status = 1
                GROUP BY 
                    years.year, months.month
                ORDER BY years.year, months.month`;
            const queryLineChartPassengers = `SELECT 
                years.year AS Yearly,
                CASE months.month
                WHEN 1 THEN 'Jan'
                WHEN 2 THEN 'Feb'
                WHEN 3 THEN 'Mar'
                WHEN 4 THEN 'Apr'
                WHEN 5 THEN 'May'
                WHEN 6 THEN 'Jun'
                WHEN 7 THEN 'Jul'
                WHEN 8 THEN 'Aug'
                WHEN 9 THEN 'Sep'
                WHEN 10 THEN 'Oct'
                WHEN 11 THEN 'Nov'
                WHEN 12 THEN 'Dec'
                END AS Monthly,
                COUNT(p.ID) AS TotalMonth
                FROM 
                    (SELECT YEAR(CreatedAt) AS year FROM Passengers GROUP BY year) AS years
                CROSS JOIN
                    (SELECT 1 AS month UNION SELECT 2 UNION SELECT 3 UNION SELECT 4 
                        UNION SELECT 5 UNION SELECT 6 UNION SELECT 7 UNION SELECT 8 
                        UNION SELECT 9 UNION SELECT 10 UNION SELECT 11 UNION SELECT 12) AS months
                LEFT JOIN 
                    Passengers p ON YEAR(p.CreatedAt) = years.year AND MONTH(p.CreatedAt) = months.month
                GROUP BY 
                    years.year, months.month
                ORDER BY years.year, months.month`;
            const queryTopDrivers = `SELECT FirstName, LastName, Avatar, PhoneNumber, d.CreatedAt, Nationality, SUM(Price) as TotalPrice
            FROM Users u, Passengers p, Drivers d, Trips t
                WHERE p.UserId = u.ID
                    AND d.PassengerId = p.ID
                    AND t.DriverId = d.ID
                        GROUP BY FirstName, LastName, Avatar, PhoneNumber, d.CreatedAt, Nationality
                        ORDER BY TotalPrice DESC
                        LIMIT 5;`;
            pool.query(querySelectTinyItems, (error, results) => {
                if(error) reject(error)
                myDashboard.tinyItems = results;
                pool.query(queryPieChartTrips, (error, results) => {
                    if(error) reject(error)
                    myDashboard.pieChartTrips = results;
                    pool.query(queryPieChartUsers, (error, results) => {
                        if(error) reject(error)
                        myDashboard.pieChartUsers = results;
                        pool.query(queryBarChartRevenue, (error, results) => {
                            if(error) reject(error)
                            myDashboard.barChartRevenue = results;
                            pool.query(queryLineChartPassengers, (error, results) => {
                                if(error) reject(error)
                                myDashboard.lineChartPassengers = results;
                                pool.query(queryTopDrivers, (error, results) => {
                                    if(error) reject(error)
                                    myDashboard.topDrivers = results;
                                    resolve(myDashboard)
                                })
                            })
                        })
                    })
                })
            })
        })
    }
}

export default Admin