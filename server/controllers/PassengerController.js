import Passenger from '../models/Passenger.js'
import General from '../fcts/General.js'

export const UpdatePassenger = async (req, res) => {
    const passenger = req.body
    const pid = req.passenger
    try {
        const uid = await General.getUserIDfromPassengerID(pid)
        const updated = await Passenger.update(passenger, uid)
        if(updated.affectedRows === 1)
            res.status(200).json(updated)
        else 
            res.status(200).json({ error: "updating passenger failed!!" })
    } catch (error) {
        res.status(401).json({ error: error.message })
    }
}

export const DeletePassenger = async (req, res) => {
    const pid = req.passenger
    try {
        const deleted = await Passenger.delete(pid)
        if(deleted.affectedRows === 1)
            res.status(200).json(deleted)
        res.status(401).json({ error: "Passenger not deleted!!" })
    } catch (error) {
        res.status(401).json({ error: error.message })
    }
}

export const getAllPassengerInfo = async (req, res) => {
    const pid = req.passenger
    try {
        const results = await Passenger.getPassengerInfo(pid)
        
        res.status(200).json({ results })
    } catch (error) {
        res.status(404).json({ error })
    }
}