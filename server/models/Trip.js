import mongoose from 'mongoose'

const TripSchema = new mongoose.Schema(
    {
        departureCity: {
            type: String,
            required: true
        },
        arrivalCity: {
            type: String,
            required: true
        },
        departureDateTime: {
            type: String,
            required: true
        },
        arrivalDateTime: {
            type: String,
            required: true
        },
        availableSeats: {
            type: Number,
            required: true,
            min: 1
        },
        price: {
            type: Number,
            required: true
        },
        description: String,
        status: {
            type: String,
            required: true
        },
        comments: Array,  // *****
        reviews: Array,     // *****
        bookings: Array    // *****
    },
    { timestamps: true }
)

const Trip = mongoose.model("Trip", TripSchema)

export default Trip