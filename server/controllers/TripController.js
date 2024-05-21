import Trip from "../models/Trip.js"
import General from "../fcts/General.js"
import Driver from "../models/Driver.js"

export const GetOneTrip = async (req, res) => {
    const {tid} = req.params
    try {
        // const results = await Trip.findBy('ID', tid)
        const results = await Trip.getOne(tid)
        res.status(200).json({ results })
    } catch (error) {
        res.status(404).json({ error })
    }
}

export const GetTrips = async (req, res) => {
    try {
        const results = await Trip.get()
        res.status(200).json({ results })
    } catch (error) {
        res.status(404).json({ error })
    }
}

export const AddTrip = async (req, res) => {
    const trip = req.body
    const uid = req.user
    try {
        if (!trip.CityDepart || !trip.CityArrive || !trip.DepartDate || !trip.ArriveDate || !trip.NomberOfPlace || !trip.Price || !trip.Description || !trip.Status || !trip.VehicleId) {
            throw "Missing all fields!"
        }
        let did
        const pid = await General.getPassengerID(uid)
        const isdriver = await Driver.countBy('PassengerId', pid)
        if(isdriver > 0) {
            did = await General.getDriverID(uid)
        }else {
            did = await Driver.create(pid)
        }
        trip.DriverId = did
        console.log("🚀 ~ AddTrip ~ trip:", trip)
        if(did) {
            const results = await Trip.add(trip)
            if(results.affectedRows === 1)
                res.status(201).json({ results })
            else
                res.status(400).json({ error: 'trip not added yet!!' })
        }else throw "Inknown Driver!!"
    } catch (error) {
        res.status(401).json({ error })
    }
}

export const FindTrip = async (req, res) => {
    const { col, value } = req.body
    try {
        const results = await Trip.findBy(col, value)
        res.status(200).json({ results })
    } catch (error) {
        res.status(404).json({ error })
    }
}

export const UpdateTrip = async (req, res) => {
    const trip = req.body
    const { tid } = req.params
    try {
        const results = await Trip.update(trip, tid)
        if(results.affectedRows === 1)
            res.status(200).json({results})
        else 
            res.status(405).json({error: "Modification for trip failed!!"})
    } catch (error) {
        res.status(404).json({ error })
    }
}

export const DeleteTrip = async (req, res) => {
    const { tid } = req.params
    try {
        const results = await Trip.delete(tid)
        if(results.affectedRows === 1)
            res.status(200).json({results})
        else 
            res.status(405).json({error: "trip not deleted!!"})
    } catch (error) {
        res.status(404).json({ error })
    }
}