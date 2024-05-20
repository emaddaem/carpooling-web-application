import fs from 'fs'
import General from '../fcts/General.js'
import Admin from '../models/Admin.js'
import Passenger from '../models/Passenger.js'
import User from '../models/User.js'
import Booking from '../models/Booking.js'
import Trip from '../models/Trip.js'
import Driver from '../models/Driver.js'

export const Dashboard = async (req, res) => {
    try {
        const myDashboard = await Admin.dashboard()
        const groupedLineChart = myDashboard.lineChartPassengers.reduce((acc, obj) => {
            const year = obj.Yearly
            if (!acc[year]) {
                acc[year] = []
            }
            acc[year].push({
                "x": obj.Monthly,
                "y": obj.TotalMonth
            })
            return acc
        }, {})
        const LineChartArray = Object.entries(groupedLineChart).map(([year, values]) => {
            return {
                "id": year,
                "label": "lineChartPassengers",
                "data": values
            }
        })
        const groupedBarChart = myDashboard.barChartRevenue.reduce((acc, obj) => {
            const year = obj.Yearly
            if (!acc[year]) {
                acc[year] = []
            }
            acc[year].push({
                "name": obj.Monthly,
                "pv": obj.TotalMonth
            })
            return acc
        }, {})
        const BarChartArray = Object.entries(groupedBarChart).map(([year, values]) => {
            return {
                [year]: values
            }
        })
        const PieTrips = Object.entries(myDashboard.pieChartTrips[0]).map(([id, val]) => {
            return {
                "id": id,
                "label": id,
                "value": val
            }
        })
        const PieUsers = Object.entries(myDashboard.pieChartUsers[0]).map(([id, val]) => {
            return {
                "id": id,
                "label": id,
                "value": val
            }
        })
        myDashboard.lineChartPassengers = LineChartArray
        myDashboard.barChartRevenue = BarChartArray
        myDashboard.pieChartTrips = PieTrips
        myDashboard.pieChartUsers = PieUsers
        res.status(200).json({myDashboard})
    } catch (error) {
        res.status(401).json({error})
    }
}

const DeleteProfil = (fileName) => {
    const path = `public/avatar/${fileName}`
    if (fs.existsSync(path)) {
        fs.unlinkSync(path)
        return true
    } else {
        return false
    }
}

export const UpdateProfil = async (req, res) => {
    const aid = req.admin
    const Avatar = req.file.filename
    const { old } = req.headers
    try {
        const uid = await General.getUserIDfromAdminID(aid)
        await User.updateProfilImage(Avatar, uid)
        const match = DeleteProfil(old)
        if(match) res.status(200).json()
        else res.status(401).json({error: 'profil image not deleted!'})
    } catch (error) {
        res.status(401).json({ error: error.message })
    }
}
export const GetAdmin = async (req, res) => {
    const aid = req.admin
    try {
        const my = await Admin.get({aid})
        if (my) {
            res.status(200).json(my)
        } else {
            res.status(401).json({error: 'Unauthorized user'})
        }
    } catch (error) {
        res.status(401).json({ error: error.message })
    }
}
export const UpdateAdmin = async (req, res) => {
    const aid = req.admin
    const data = req.body
    try {
        const {UserId: uid} = await General.getUserIDfromAdminID(aid)
        if(uid) {
            const results = await User.update(data, uid)
            if(results.affectedRows === 1)
                res.status(200).json({results})
            else 
                res.status(404).json({error: "Update fields for Admin: failed!"})
        }else throw 'User ID WAS NOT FOUND!!'
    } catch (error) {
        res.status(401).json({ error: error.message })
    }
}
export const LogOut = async (req, res) => {
    const aid = req.admin
    const data = req.body
    try {
        const results = await Admin.updateAttrLastLogOut(data, aid)
        if(results.affectedRows === 1)
            res.status(200).json({results})
        else 
            res.status(404).json({error: "Update field lastLogOut failed!"})
    } catch (error) {
        res.status(401).json({ error: error.message })
    }
}
export const GetTrips = async (req, res) => {
    const aid = req.admin;
    const { page = 0, pageSize = 5 } = req.query;
    try {
        const trips = await Trip.getTripsForAdmin({ page: parseInt(page), pageSize: parseInt(pageSize) });
        const count = await Trip.count();
        const tripsWithPassengers = await Promise.all(trips.map(async (trip) => {
            const Passengers = await Trip.getPassengersByTripID(trip.TID);
            return {
                ...trip,
                NumberOfPlaces: trip.NumberOfPlaces - Passengers.length,
                Passengers
            }
        }))
        if (count === 0) {
            res.status(200).json([]);
        } else {
            res.status(200).json({ count, trips: tripsWithPassengers });
        }
    } catch (error) {
        res.status(401).json({ error: error.message });
    }
}
export const GetBookings = async (req, res) => {
    const aid = req.admin
    const { page = 0, pageSize = 5 } = req.query
    try {
        const bookings = await Booking.get({page: parseInt(page), pageSize: parseInt(pageSize)})
        const count = await Booking.count()
        if (count === 0) {
            res.status(200).json([])
        } else {
            res.status(200).json({count, bookings})
        }
    } catch (error) {
        res.status(401).json({ error: error.message })
    }
}
export const GetPassengers = async (req, res) => {
    const aid = req.admin
    const { page = 0, pageSize = 5 } = req.query
    try {
        const passengers = await Passenger.get({page: parseInt(page), pageSize: parseInt(pageSize)})
        const count = await Passenger.count()
        if (count === 0) {
            res.status(200).json([])
        } else {
            res.status(200).json({count, passengers})
        }
    } catch (error) {
        res.status(401).json({ error: error.message })
    }
}
export const GetDrivers = async (req, res) => {
    const aid = req.admin
    const { page = 0, pageSize = 5 } = req.query
    try {
        const drivers = await Driver.getDriversForAdmin({page: parseInt(page), pageSize: parseInt(pageSize)})
        const count = await Driver.count()
        const driversWithVehicles = await Promise.all(drivers.map(async (driver) => {
            const Vehicles = await Driver.getVehiclesByDriverID(driver.DID)
            return {
                ...driver,
                Vehicles
            }
        }))
        if (count === 0) {
            res.status(200).json([])
        } else {
            res.status(200).json({count, drivers: driversWithVehicles})
        }
    } catch (error) {
        res.status(401).json({ error: error.message })
    }
}