import { prisma } from "../db/index.mjs";

const addToWatchlist = async (req, res) => {
    try {
        const { movieId, status, rating, notes } = req.body;

        const { userId } = req.user;

        // verify movie exists
        const movie = await prisma.movie.findUnique({
            where: { id: movieId }
        });

        if (!movie) {
            return res.status(404).json({
                error: "movie not found"
            })
        }

        const existingInWatchlist = await prisma.watchlistItem.findUnique({
            where: {
                userId_movieId: {
                    userId: userId,
                    movieId: movieId
                }
            }
        });

        if (existingInWatchlist) {
            return res.status(400).json({ error: "movie already in the watchlist" });
        }


        const watchlistItem = await prisma.watchlistItem.create({
            data: {
                userId,
                movieId,
                status: status || "PLANNED",
                rating,
                notes
            }
        })

        return res.status(201).json({
            status: "Success",
            data: watchlistItem
        })


    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "something went wrong" })
    }
}

const removeFromWatchlist = async (req, res) => {
    try {
        const { movieId, status, rating, notes } = req.body;

        const { userId } = req.user;

        // verify movie exists
        const movie = await prisma.movie.findUnique({
            where: { id: movieId }
        });

        if (!movie) {
            return res.status(404).json({
                error: "movie not found"
            })
        }

        const existingInWatchlist = await prisma.watchlistItem.findUnique({
            where: {
                userId_movieId: {
                    userId: userId,
                    movieId: movieId
                }
            }
        });

        if (existingInWatchlist) {
            return res.status(400).json({ error: "movie already in the watchlist" });
        }


        const watchlistItem = await prisma.watchlistItem.create({
            data: {
                userId,
                movieId,
                status: status || "PLANNED",
                rating,
                notes
            }
        })

        return res.status(201).json({
            status: "Success",
            data: watchlistItem
        })


    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "something went wrong" })
    }
}

export {
    addToWatchlist,
    removeFromWatchlist
}