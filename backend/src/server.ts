import app from "./index";
import dotenv from "dotenv";
import { connectDB } from "./shared/prisma/prisma";
import { logger } from "./shared/logger";

dotenv.config();

const PORT = process.env.PORT || 5000;

async function startServer() {
app.listen(PORT, async () => {
    logger.info({ port: PORT }, `ResultTrack API running on port ${PORT}`);

    try {
        await connectDB();
        logger.info("Database connected");
    } catch (error) {
        logger.error({ err: error }, "Database connection failed");
    }
});

}

startServer()
