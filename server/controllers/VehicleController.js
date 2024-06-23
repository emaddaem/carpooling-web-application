import Vehicle from "../models/Vehicle.js"
import General from "../fcts/General.js";

export const GetVehicles = async (req, res) => {
    try {
        const results = await Vehicle.get();
        res.status(200).json({ results })
    } catch (error) {
        res.status(404).json({ error })
    }
}

export const GetDriverVehicles = async (req, res) => {
    const {did} = req.params
    try {
        const results = await Vehicle.findBy('DriverId', did)
        res.status(200).json({ results })
    } catch (error) {
        res.status(404).json({ error })
    }
}

export const AddVehicle = async (req, res) => {
    const vehicle = req.body
    try {
        const pid = req.passenger
        const did = await General.getDriverIDfromPassengerID(pid)
        vehicle.DriverId = did
        if (!vehicle.brand || !vehicle.model || !vehicle.type || !vehicle.color || !vehicle.numberPlate || !vehicle.YearOfRegistration || !vehicle.capacity) {
            throw "Veuillez remplir tous les champs obligatoires.";
        }
        const results = await Vehicle.add(vehicle);
        res.status(200).json({ results })
    } catch (error) {
        res.status(404).json({error})
    }
}

export const FindVehicle = async (req, res) => {
    const { col, value } = req.body
    try {
        const results = await Vehicle.findBy(col, value);
        res.status(200).json({ results })
    } catch (error) {
        res.status(404).json({error})
    }
}

export const UpdateVehicle = async (req, res) => {
    const vehicle = req.body
    const { vid } = req.params
    try {
        const results = await Vehicle.update(vehicle, vid);
        if(results.affectedRows === 1)
            res.status(200).json({results})
        else 
            res.status(404).json({error: "Modification for vehicle failed!!"})
    } catch (error) {
        res.status(404).json({error})
    }
}

export const DeleteVehicle = async (req, res) => {
    const { vid } = req.params
    try {
        const results = await Vehicle.delete(vid);
        if(results.affectedRows === 1)
            res.status(200).json({results})
        else 
            res.status(405).json({error: "trip not deleted!!"})
    } catch (error) {
        res.status(404).json({error})
    }
}