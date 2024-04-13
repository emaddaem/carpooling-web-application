import nodeMailer from 'nodemailer'

export const sendOneMail = (req, res) => {
    // const {  }
    try {
        const transporter = nodeMailer.createTransport({
            host: 'mail.Carpooling.Info',
            port: 465,
            secure: true,
            auth: {
                user: 'ikarnadereda@gmail.com',
                pass: 'N'
            },
        })
    } catch (error) {
        res.status(401).json({error})
    }
}