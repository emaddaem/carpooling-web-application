import mongoose from 'mongoose'

const BookingSchema = new mongoose.Schema(
    {
        bookingDate: String,
        status: String,
        totalPrice: Number
    },
    { timestamps: true }
)

const Booking = mongoose.model("Booking", BookingSchema)

export default Booking