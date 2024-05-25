import Driver from '../models/Driver.js'
import General from "../fcts/General.js"


export const getDriverId = async (req, res) => {
    const pid = req.passenger
    try {
        const did = await General.getDriverIDfromPassengerID(pid)
        if(did && did !== null) {
            res.status(200).json(did);
        } else res.status(200).json(null);
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Error retrieving driver ID" })
    }
}

export const AddDriver = async (req, res) => {
    const driver = req.body
    try {
        if (!driver.Languages) {
            throw "Missing languages field !"
        }
        const pid = req.passenger
        driver.PassengerId = pid
        const results = await Driver.add(driver)
        if(results.affectedRows === 1)
            res.status(201).json({ results })
        else
            res.status(400).json({ error: 'Driver not added yet!!' })
    } catch (error) {
        res.status(401).json({ error: error.message })
    }
}

export const GetDrivers = async (req, res) => {
    try {
        const drivers = await Driver.get()
        if (drivers.length === 0) {
            res.status(200).json([])
        }
        res.status(200).json(drivers)
    } catch (error) {
        res.status(404).json({ error: error.message })
    }
}