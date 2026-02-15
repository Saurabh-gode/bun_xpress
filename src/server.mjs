import express from "express";

//import routes
import movieRoutes from "./routes/movieRoutes.mjs";

const app = express();

const PORT = 5001;

app.use(movieRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
})
