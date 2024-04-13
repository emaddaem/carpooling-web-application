import Driver from '../models/Driver.js'


export const GetDrivers = async (req, res) => {
    try {
        const drivers = await Driver.get()
        console.log("🚀 ~ GetDrivers ~ drivers:", drivers)
        if (drivers.length === 0) {
            res.status(200).json([])
        }
        res.status(200).json(drivers);
    } catch (error) {
        res.status(404).json({ error: error.message });
    }
}