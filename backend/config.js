import dotenv from "dotenv"

dotenv.config();

export const config = {
    db: {
        URL: process.env.DB_URI
    },
    server: {
        Port: process.env.PORT
    },
    JWT: {
        secret: process.env.JWT_SECRET_KEY
    },
    email: {
        User_email: process.env.USER_EMAIL,
        User_password: process.env.USER_PASSWORD
    },
    wompi: {
        Grant_Type: process.env.GRANT_TYPE,
        Audience: process.env.AUDIENCE,
        Client_Id: process.env.CLIENT_ID,
        Client_Secret: process.env.CLIENT_SECRET
    }
}