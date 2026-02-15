import jwt from "jsonwebtoken";

const generateJWT = (user) => {
    const payload = user;
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRY || "7d"
    })

    return token;
}


export {
    generateJWT
}
