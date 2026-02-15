import { prisma } from "../db/index.mjs";

const getMovies = async (req, res) => {
    try {

        const movies = await prisma.movie.findMany();

        return res.status(200).json({
            message: "success",
            data: movies
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "something went wrong" })
    }
}

export {
    getMovies
}
