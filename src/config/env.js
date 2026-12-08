import dotenv from "dotenv";
import {z} from "zod";

// Load environment variables from .env 
dotenv.config();

// Define the expected environment variables
const envSchema = z.object({
    NODE_ENV: z.enum(["development","production","test"]).default("development"),
    PORT: z.coerce.number().int().positive().default(5000),
    MONGODB_URI: z.string().min(1,"MONGODB_URI is required"),
    CORS_ORIGIN: z.string().default("http://localhost:3000"),
    LOG_LEVEL: z.enum(["fatal","error","warn","info","debug","trace","silent"]).default("info")
    
});

// Validate process.env
const result = envSchema.safeParse(process.env);

if(!result.success){
    console.error("Invalid Environment Configuration");
    console.error(z.treeifyError(result.error));
    process.exit(1);
}

// Export validated Configuration
export const env = Object.freeze(result.data);