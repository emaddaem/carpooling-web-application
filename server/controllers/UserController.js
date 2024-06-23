import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
import validator from 'validator'
import User from '../models/User.js'
import Passenger from '../models/Passenger.js'
import General from '../fcts/General.js'

dotenv.config()

const createToken = (_id, _user) => {
    return jwt.sign({_id, _user}, process.env.SECRET, {expiresIn: '7d'})
}

export const LogIn = async (req, res) => {
    const { email, password } = req.body
    try {
        if (!email  || !password) throw ("Veuillez remplir tous les champs obligatoires.")
        if (!validator.isEmail(email)) throw ('Adresse email est invalide.')
        const userId = await User.login({ email, password })
        var token
        var isAdmin
        const isPassenger = await General.getPassengerID(userId)
        if(isPassenger){
            token = createToken(isPassenger, 'passenger')
            res.status(200).json({ token })
        }else {
            isAdmin = await General.getAdminID(userId)
            if(isAdmin){
                token = createToken(isAdmin, 'admin')
                res.status(200).json({ token, status: 'admin' })
            }else
                throw 'Unauthorization user'
        }
    } catch (error) {
        res.status(404).json({ error })
    }
}

export const SignUp = async (req, res) => {
    const passenger = req.body
    try {
        if (!passenger.FirstName || !passenger.LastName || !passenger.Email || !passenger.Password || !passenger.PhoneNumber || !passenger.CIN || !passenger.Sexe || !passenger.Nationality || !passenger.BirthOfDate) throw ("Veuillez remplir tous les champs obligatoires.")
        if (!validator.isEmail(passenger.Email)) throw ("Adresse email invalide.")
        if (!validator.isStrongPassword(passenger.Password)) throw ("Mot de passe invalide.")
        const exist = await User.countBy('Email', passenger.Email)
        if (exist === 0)  {
            const userId = await User.create(passenger)
            const pid = await Passenger.create(userId)
            const token = createToken(pid, 'passenger')
            res.status(200).json({ token })
        } else throw "Account exist!!"
    } catch (error) {
        res.status(404).json({error})
    }
}