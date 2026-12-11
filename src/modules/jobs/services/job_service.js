import Job from "../models/job_model.js";

export async function createJob(jobData){

    const job = new Job({
        name: jobData.name,
        payload: jobData.payload
    });

    await job.save();

    return job;

}