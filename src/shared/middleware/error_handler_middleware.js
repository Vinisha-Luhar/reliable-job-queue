import {AppError} from '../errors/app_error.js';
import {logger} from '../logger/logger.js';

export function errorHandler(error, req, res, next){
    if(res.headersSent){
        return next(error);
    }

    let statusCode = 500;
    let message = "Internal Server Error";

    if(error instanceof AppError){
        statusCode = error.statusCode;
        message = error.message;
    } else if (error.name === "ValidationError"){
        statusCode = 400;
        message = "Database Validation Failed";
    } else if (error.name === "CastError"){
        statusCode = 400;
        message = "Invalid Data Format";
    }

    logger.error({
        err: error,
        method: req.method,
        path: req.originalUrl
    },
    "Request Failed");

    res.status(statusCode.json({
        success: false,
        message,
        ...(process.env.NODE_ENV === "development" && {error: error.stack})
    }));
}