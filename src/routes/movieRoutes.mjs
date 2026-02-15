import { Router } from "express";

const movieRouter = Router();

movieRouter.get("/movie", (req, res) => {
    res.json({ movie: "Selmon boi \n" });
})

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