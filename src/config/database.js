import mongoose from "mongoose";
import {env} from "../config/env.js";
import {logger} from "../shared/logger/logger.js";

export async function connectDatabase(){
    try{
        await mongoose.connect(env.MONGODB_URI,{
            serverSelectionTimeoutMS: 10000,
            maxPoolSize: 10
        });

        logger.info("MongoDB Connected Successfully");
    }
    catch(error){
        logger.error({err: error},"MongoDB Connection Failed");
        throw error;
    }
}

export async function disconnectDatabase(){
    await mongoose.disconnect();
    logger.info("MongoDB disconnected");
}