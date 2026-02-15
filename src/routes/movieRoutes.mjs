import { Router } from "express";
import { getMovies } from "../controllers/movieController.mjs";

const movieRouter = Router();

movieRouter.get("/movie", getMovies)

movieRouter.post("/movie", (req, res) => {
    res.json({ movie: "Selmon boi" });
})

movieRouter.put("/movie", (req, res) => {
    res.json({ movie: "Selmon boi" });
})

movieRouter.delete("/movie", (req, res) => {
    res.json({ movie: "Selmon boi" });
})


export default movieRouter;