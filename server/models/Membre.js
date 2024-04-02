import mongoose from 'mongoose'

const MembreSchema = new mongoose.Schema(
    {
        firstName: {
            type: String,
            required: true,
            min: 2,
            max: 100
        },
        lastName: {
            type: String,
            required: true,
            min: 2,
            max: 100
        },
        email: {
            type: String,
            required: true,
            max: 50,
            unique: true
        },
        password: {
            type: String,
            required: true,
            min: 8
        },
        phone: String,
        nationality: String,
        birthOfDate: String,
        sexe: String,
        avatar: String,
        cin: String,
        lang: String,
        role: {
            type: String,
            enum: ["passenger", "driver", "admin"]
        },
        averageReview: String,
        travelPreference: Array, // of string (city)
        bookings: Array,    // of  string (ID)
        trips: Array,        // of  string (ID)
        vehicle: Array,   // of  string (ID)
        comments: Array,  // of  string (ID)
        reviews: Array,   // of  string (ID)
    },
    { timestamps: true }
)

const Membre = mongoose.model("Membre", MembreSchema)

export default Membre