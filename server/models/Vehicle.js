import mongoose from 'mongoose'

const VehicleSchema = new mongoose.Schema(
    {
        brand: String,
        model: String,
        vehicleType: String,
        color: String,
        licensePlate: String,
        registrationYear: String,
        capacity: Number
    },
    { timestamps: true }
)

const Vehicle = mongoose.model("Vehicle", VehicleSchema)

export default Vehicle