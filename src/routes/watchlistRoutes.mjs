import { Router } from "express";
import { authMiddleware } from "../middleware/auth.mjs";
import { addToWatchlist, removeFromWatchlist } from "../controllers/watchlistController.mjs";

const watchlistRouter = Router();

watchlistRouter.use(authMiddleware);

watchlistRouter.post("/watchlist", addToWatchlist);

watchlistRouter.delete("/watchlist/:id", removeFromWatchlist);

export default watchlistRouter;

