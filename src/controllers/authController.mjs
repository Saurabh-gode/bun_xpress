import { prisma } from "../db/index.mjs";
import { generateJWT } from "../utils/token.mjs";


const HASH_COST = 4;


const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // check if user already exists
        const userExists = await prisma.user.findUnique({
            where: { email: email },
        })

        if (userExists) {
            return res.status(400).json({ error: "user already exists with this email" })
        }

        // hashing password

        const bcryptHash = await Bun.password.hash(password, {
            algorithm: "bcrypt",
            cost: HASH_COST, // number between 4-31
        });


        // create user
        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: bcryptHash
            }
        })

        res.status(201).json({ message: user });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "something went wrong" })
    }
}


const loginUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // check if user already exists
        const userExists = await prisma.user.findUnique({
            where: { email: email },
        })

        if (!userExists) {
            return res.status(401).json({ error: "user does not exists" })
        }

        // hashing password

        const bcryptHash = await Bun.password.hash(password, {
            algorithm: "bcrypt",
            cost: HASH_COST, // number between 4-31
        });

        const isMatch = await Bun.password.verify(password, bcryptHash);


        if (!isMatch) {
            return res.status(401).send({
                message: "login failed.",
            })
        }
        let user = {
            userId: userExists.id,
            name: userExists.name,
            email: userExists.email,
        }

        // generate token
        const token = generateJWT(user)

        return res.status(200).cookie("jwt", token, {
            httpOnly: true,
            // secure: true,
            sameSite: "strict",
            maxAge: (1000 * 60 * 60 * 24) * 7,
        }).send({
            message: "login success.",
            data: user,
            token
        })


    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "something went wrong" })
    }
}

const logoutUser = async (req, res) => {
    try {

        return res.status(200).cookie("jwt", "", {
            expires: new Date(0),
        }).send({
            message: "logout success.",
        })


    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "something went wrong" })
    }
}

export {
    registerUser,
    loginUser,
    logoutUser
}
