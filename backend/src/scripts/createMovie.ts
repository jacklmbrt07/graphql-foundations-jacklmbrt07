import dotenv from "dotenv";

// Load environment variables
dotenv.config();

// Import the fake movie creator
import createFakeMovie from "../tests/seed/createFakeMovie";
import connectDb from "../database/createDbConnection";

async function createMovie(){
    const dataSourceInstance = await connectDb()

    await createFakeMovie(dataSourceInstance)
}

// Create the movie
createMovie()

