import Booking from "../models/Booking.js"

export const AddBooking = async (req, res) => {
    const booking = req.body
    const pid = req.passenger
    try {
        booking.PassengerId = pid
        if (!booking.TripId || !booking.BookingDate || !booking.Status) {
            throw "Missing all fields!"
        }
        const results = await Booking.add(booking)
        res.status(200).json({ results })
    } catch (error) {
        res.status(404).json({error})
    }
}

export const FindBooking = async (req, res) => {
    const { col, value } = req.body
    try {
        const results = await Booking.findBy(col, value)
        res.status(200).json({ results })
    } catch (error) {
        res.status(404).json({error})
    }
}

export const UpdateBooking = async (req, res) => {
    const booking = req.body
    const { bid } = req.params
    try {
        const results = await Booking.update(booking, bid)
        if(results.affectedRows === 1)
            res.status(200).json({results})
        else 
            res.status(404).json({error: "Updating for Booking failed!!"})
    } catch (error) {
        res.status(404).json({error})
    }
}

export const DeleteBooking = async (req, res) => {
    const { bid } = req.params
    try {
        const results = await Booking.delete(bid)
        if(results.affectedRows === 1)
            res.status(200).json({results})
        else 
            res.status(405).json({error: "Booking not deleted!!"})
    } catch (error) {
        res.status(404).json({error})
    }
}