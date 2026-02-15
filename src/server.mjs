import express from "express";
import { connectDB } from "./db/index.mjs";

//import routes
import authRoutes from "./routes/authRoutes.mjs";
import movieRoutes from "./routes/movieRoutes.mjs";
import watchlistRoutes from "./routes/watchlistRoutes.mjs";
import { authMiddleware } from "./middleware/auth.mjs";

const PORT = 5001;


const app = express();
connectDB();

app.use(express.json());

//routes
app.use("/auth", authRoutes);
app.use(movieRoutes);
app.use(watchlistRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
})
