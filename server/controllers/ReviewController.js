
import Review from "../models/Review.js"



export const AddReview = async (req, res) => {
    const review = req.body
    const pid = req.passenger
    try {
        review.PassengerId = pid
        if (!review.TripId || !review.Note) {
            throw "Missing all fields!"
        }

        const rid = await Review.Exist(review.TripId, pid)

        let results
        if(rid == null) {
            results = await Review.add(review)
        }else {
            results = await Review.update(review, rid.ID);
        }
                
        res.status(200).json({ results })
    } catch (error) {
        res.status(404).json({error: error.message})
    }
}

// export const hasPassengerRatedTrip  = async (req, res) => {
//     const review = req.body
//     const pid = req.passenger
//     try {
//         review.PassengerId = pid
//         if (!review.TripId || !review.Note) {
//             throw "Missing all fields!"
//         }

//         let results
        
//         results = await Review.add(review)
        
//         res.status(200).json({ results })
//     } catch (error) {
//         res.status(404).json({error: error.message})
//     }
// }




