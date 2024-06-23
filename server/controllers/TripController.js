import Trip from "../models/Trip.js"
import General from "../fcts/General.js"
import Driver from "../models/Driver.js"
import Booking from "../models/Booking.js"
import { calculateTotalReservedSeats } from './BookingController.js';

// export const GetOneTrip = async (req, res) => {
//     const {tid} = req.params
//     try {
//         // const results = await Trip.findBy('ID', tid)
//         const results = await Trip.getOne(tid)
//         res.status(200).json({ results })
//     } catch (error) {
//         res.status(404).json({ error })
//     }
// }

export const GetOneTrip = async (req, res) => {
    const {tid} = req.params
    try {
        // const results = await Trip.findBy('ID', tid)
        const results = await Trip.getOne(tid)

        let availableSeats

        try {
            const totalReservedSeats = await calculateTotalReservedSeats(results[0].TripId);
            availableSeats = results[0].NumberOfPlaces - totalReservedSeats;
        } catch (error) {
            availableSeats = results[0].NumberOfPlaces;
        }
        
        results[0].availableSeats = availableSeats;
        
        res.status(200).json({ results })
    } catch (error) {
        res.status(404).json({ error })
    }
}

// export const GetTrips = async (req, res) => {
//     try {
//         const results = await Trip.get()
//         res.status(200).json({ results })
//     } catch (error) {
//         res.status(404).json({ error })
//     }
// }

export const GetTrips = async (req, res) => {
    try {
        const trips = await Trip.get();

        let availableSeats;
        const updatedTrips = await Promise.all(trips.map(async (trip) => {
            try {
                const totalReservedSeats = await calculateTotalReservedSeats(trip.TripId);
                availableSeats = trip.NumberOfPlaces - totalReservedSeats;
            } catch (error) {
                availableSeats = trip.NumberOfPlaces;
            }
            
            trip.availableSeats = availableSeats;

            return trip;
        }));

        res.status(200).json({ results: updatedTrips });
    } catch (error) {
        res.status(404).json({ error });
    }
};

export const AddTrip = async (req, res) => {
    const trip = req.body
    const pid = req.passenger
    try {
        if (!trip.DepartureCity || !trip.CityToArrive || !trip.DepartureDate || !trip.ArrivalDate || !trip.NumberOfPlaces || !trip.Price || !trip.Description || !trip.Status || !trip.VehicleId) {
            throw "Veuillez remplir tous les champs !"
        }
        let did
        const isdriver = await Driver.countBy('PassengerId', pid)
        if(isdriver > 0) {
            did = await General.getDriverIDfromPassengerID(pid)
        }else {
            did = await Driver.create(pid)
        }
        trip.DriverId = did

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

export const GetDriverTrips = async (req, res) => {
    const pid = req.passenger

    try {
        const did = await General.getDriverIDfromPassengerID(pid)

        if(did && did !== null) {
            try {
                const trips = await Trip.getDriverTrips(did);
    
                let availableSeats;
                const updatedTrips = await Promise.all(trips.map(async (trip) => {
                    try {
                        const totalReservedSeats = await calculateTotalReservedSeats(trip.TripId);
                        availableSeats = trip.NumberOfPlaces - totalReservedSeats;
                    } catch (error) {
                        availableSeats = trip.NumberOfPlaces;
                    }
                    
                    trip.availableSeats = availableSeats;
    
                    return trip;
                }));
    
                res.status(200).json({ results: updatedTrips });
            } catch (error) {
                res.status(404).json({ error: error.message });
            }

        } else res.status(500).json({ message: "Error retrieving driver ID" })
    // }
    
    } catch (error) {
        res.status(500).json({ message: "Error retrieving driver ID" })
    }
};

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

// export const DeleteTrip = async (req, res) => {
//     const { tid } = req.params
//     try {
//         const results = await Trip.delete(tid)
//         if(results.affectedRows === 1)
//             res.status(200).json({results})
//         else 
//             res.status(405).json({error: "trip not deleted!!"})
//     } catch (error) {
//         res.status(404).json({ error })
//     }
// }

export const DeleteTrip = async (req, res) => {
    const { tid } = req.params
    try {
        // Rechercher toutes les réservations associées au trajet
        const bookings = await Booking.findBy('TripId', tid);

        if(bookings.length > 0){
            // Supprimer chaque réservation
            for (const booking of bookings) {
                await Booking.delete(booking.ID);
            }
        }

        const results = await Trip.delete(tid)

        if(results.affectedRows === 1)
            res.status(200).json({results})
        else 
            res.status(405).json({error: "trip not deleted!!"})
    } catch (error) {
        res.status(404).json({ error })
    }
}

export const updateTripStatus = async (req, res) => {
    const { tid } = req.params;
    const { status } = req.body;
    try {
        const trip = await Trip.findBy("ID", tid)
        
        if (!trip) {
            return res.status(404).json({ error: 'Trip not found' });
        }

        trip[0].status = status;
        await Trip.update(trip[0], tid)

        res.status(200).json({ message: 'Trip status updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};