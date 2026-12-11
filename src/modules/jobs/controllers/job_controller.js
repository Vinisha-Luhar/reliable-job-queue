import {createJob} from "../services/job_service.js";

export async function createJobController(req,res){
    const job = await createJob(req.body);

    return res.status(201).json({
        success: true,
        message: "Job Created Successfully",
        data: {
            id: job._id,
            name: job.name,
            payload: job.payload,
            status: job.status,
            priority: job.priority,
            attempts: job.attempts,
            maxAttempts: job.maxAttempts,
            availableAt: job.availableAt,
            createdAt: job.createdAt,
        }
    });

}