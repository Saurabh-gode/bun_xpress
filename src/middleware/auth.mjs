import jwt from "jsonwebtoken";

const authMiddleware = async (req, res, next) => {
    try {
        let token;

        if (req.headers["authorization"] && req.headers["authorization"].startsWith("Bearer")) {
            token = req.headers["authorization"].split(" ")[1];
        } else {
            return res.status(401).json({ message: "user not authenticated." })
        }

        // verify token
        const decodedTkn = jwt.verify(token, process.env.JWT_SECRET);

        // console.log(decodedTkn);

        req.user = decodedTkn
        next();
    } catch (error) {
        console.log(error);

        if(error.name === "JsonWebTokenError"){
            return res.status(401).json({ message: error.message })
        }

        return res.status(500).json({ message: "something went wrong" })
    }
}

export {
    authMiddleware
}