import Booking from "../models/Booking.js"
import Passenger from "../models/Passenger.js"
import Review from "../models/Review.js"
import Trip from "../models/Trip.js"

// export const AddBooking = async (req, res) => {
//     const booking = req.body
//     const pid = req.passenger
//     try {
//         booking.PassengerId = pid
//         booking.Status = 0 // 0 : En attente
//         // if (!booking.TripId || !booking.NumberOfPassengers) {
//         if (!booking.TripId) {
//             throw "Missing all fields!"
//         }
//         const results = await Booking.add(booking)
//         res.status(200).json({ results })
//     } catch (error) {
//         res.status(404).json({error: error.message})
//     }
// }

export const AddBooking = async (req, res) => {
    const booking = req.body
    const pid = req.passenger

    try {
        booking.PassengerId = pid
        booking.Status = 0
        if (!booking.TripId || !booking.NumberOfPassengers) {
        // if (!booking.TripId) {
            throw "Missing all fields!"
        }
        // const bookingExist = await Booking.Exist(booking.TripId, pid)
        const bid = await Booking.Exist(booking.TripId, pid)
 

        let results
        if(bid == null) {
            results = await Booking.add(booking)
        }else {
            booking.NumberOfPassengers = booking.NumberOfPassengers + booking.NumberOfPassengers
            
            results = await Booking.update(booking, bid.ID)
        }
        res.status(200).json({ results })
    } catch (error) {
        res.status(404).json({error})
    }
}

// export const getPassengerBookings = async (req, res) => {
//     const pid = req.passenger

//     try {
//         const results = await Booking.findBy("PassengerId", pid)
//         res.status(200).json({ results })
//     } catch (error) {
//         res.status(404).json({error})
//     }
// }

// export const getPassengerBookings = async (req, res) => {
//     const pid = req.passenger;
    
//     try {
//         const bookings = await Booking.findBy("PassengerId", pid);
        
//         // Fetch related trip data for each booking
//         const results = await Promise.all(bookings.map(async (booking) => {
//             const hasRated = await Review.hasPassengerRatedTrip(booking.TripId, pid)
//             if (hasRated.count > 0)
//                 booking["hasRated"] = hasRated;
//             else
//                 booking["hasRated"] = null;
            
//             const trip = await Trip.getOne(booking.TripId);
//             return {
//                 ...booking,
//                 trip,
//             };
//         }));

//         res.status(200).json({ results });
//     } catch (error) {
//         res.status(404).json({ error });
//     }
// };

export const getPassengerBookings = async (req, res) => {
    const pid = req.passenger;
    
    try {
        const bookings = await Booking.findBy("PassengerId", pid);
        
        // Fetch related trip data for each booking
        const results = await Promise.all(bookings.map(async (booking) => {
            const hasRated = await Review.hasPassengerRatedTrip(booking.TripId, pid)
            if (hasRated.count > 0)
                booking["hasRated"] = hasRated;
            else
                booking["hasRated"] = null;
            
            const trip = await Trip.getOne(booking.TripId);

            let availableSeats

            try {
                const totalReservedSeats = await calculateTotalReservedSeats(booking.TripId);
                availableSeats = trip[0].NumberOfPlaces - totalReservedSeats;
            } catch (error) {
                availableSeats = trip[0].NumberOfPlaces;
            }
            
            trip[0].availableSeats = availableSeats;

            return {
                ...booking,
                trip,
            };
        }));

        res.status(200).json({ results });
    } catch (error) {
        res.status(404).json({ error });
    }
};

export const getTotalReservedSeats = async (req, res) => {
    const {tid} = req.params
    
    try {
        // Rechercher toutes les réservations pour le TripId donné
        const bookings = await Booking.findBy("TripId", tid);

        // Calculer le nombre total de places réservées
        const totalSeats = bookings.reduce((total, booking) => {
            return total + booking.NumberOfPassengers;
        }, 0);

        res.status(200).json({ totalSeats });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const calculateTotalReservedSeats = async (tripId) => {
    try {
        const bookings = await Booking.findBy("TripId", tripId);
        const totalSeats = bookings.reduce((total, booking) => total + booking.NumberOfPassengers, 0);

        return totalSeats;
    } catch (error) {
        throw new Error('Error calculating total reserved seats');
    }
};

export const getTripBookings = async (req, res) => {
    const { tid } = req.params
    
    try {
        const bookings = await Booking.findBy("TripId", tid);
        
        // Fetch related trip data for each booking
        const results = await Promise.all(bookings.map(async (booking) => {
            const passenger = await Passenger.getPassengerInfo(booking.PassengerId)
            
            return {
                ...booking,
                passenger,
            };
        }));

        res.status(200).json({ results });
    } catch (error) {
        res.status(404).json({ error });
    }
};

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
    const { tid } = req.params
    try {
        const results = await Booking.update(booking, tid)
        if(results.affectedRows === 1)
            res.status(200).json({results})
        else 
            res.status(404).json({error: "Updating for Booking failed!!"})
    } catch (error) {
        res.status(404).json({error})
    }
}

export const DeleteBooking = async (req, res) => {
    const { tid } = req.params
    try {
        const results = await Booking.delete(tid)
        if(results.affectedRows === 1)
            res.status(200).json({results})
        else 
        res.status(405).json({error: "Booking not deleted!!"})
    } catch (error) {
        res.status(404).json({error})
    }
}