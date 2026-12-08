import http from "node:http";
import app from "./app.js";
import {env} from "./config/env.js";
import {logger} from "./shared/logger/logger.js";
import {connectDatabase, disconnectDatabase} from "./config/database.js";

let server;
let isShuttingDown = false;

async function startServer(){
    try{
        // Connect to MongoDB before accepting requests
        await connectDatabase();

        // Create HTTP Server
        server = http.createServer(app);

        // start listening
        server.listen(env.PORT,()=>{
            logger.info(
                {port: env.PORT},
                "HTTP Server Started Successfully"
            );
        });
    }
    catch(error){
        logger.fatal(
            {err: error},
            "Application Startup Failed"
        );  
        process.exit(1);
    }
}

async function gracefulShutdown(signal){
    if(isShuttingDown){
        return;
    }

    isShuttingDown = true;

    logger.info(
        {signal},
        "Graceful Shutdown Initiated"
    );

    if(!server)
    {
        try{
            await disconnectDatabase();
            process.exit(0);

        } catch(error){
            logger.fatal({err: error},"Shutdown Failed");
            process.exit(1);
        }
        return;
    }

    server.close(async (error)=>{
        if(error){
            logger.error(
                {err: error},
                "Http Server Shutdown Failed"
            );
        }

        try{
            await disconnectDatabase();
            logger.info("Application Shut Down Successfully");
            process.exit(error? 1: 0);
        }
        catch(shutdownError){
            logger.fatal(
            { err: shutdownError },
            "Database shutdown failed");
            process.exit(1);
        }
    });
}

// Handle operating system shutdown signals
process.on("SIGINT", () => {
  void gracefulShutdown("SIGINT");
});

process.on("SIGTERM", () => {
  void gracefulShutdown("SIGTERM");
});

// Start the application
void startServer();
