import mongoose from "mongoose";

// Stores information about the most recent job error
const jobErrorSchema = new mongoose.Schema({
    name: {type: String,default: null},
    message: {type: String,required: true},
    stack: {type: String,default: null},
    occurredAt: {type: Date,default: Date.now},   
},
{_id: false}
);

const jobSchema = new mongoose.Schema(
    {

    // Identifies which handler should execute the job
    name: {type: String, required: true, trim: true, maxLength: 120, match: /^[a-z0-9]+(?:-[a-z0-9]+)*$/},

    // Data required by the Job handler
    payload: {type: mongoose.Schema.Types.Mixed, required: true, default: ()=>({}),
                validate: {validator: (value)=> value !== null && typeof value === "object" && !Array.isArray(value) && !(value instanceof Date), message: "Payload Must be plain Object"},},
    

    //Current State of the Job
    status: {type: String, enum: ["pending", "processing", "completed", "dead_letter"], default: "pending", required: true},

    // Priority: 1 = High, 2 = Medium, 3 = Low.
    priority: {type: Number, enum: [1,2,3], default: 2, required: true},

    // Earliest Time when the Job can be processed
    availableAt: {type: Date, default: Date.now, required: true},

    //Number of execution attempts started
    attempts: {type: Number, default: 0, required: true},

    // Maximum permitted execution attempts
    maxAttempts: {type: Number, default: 5, min: 1},

    // Worker Ownership Information
    lockedBy: {type: String, default: null},

    // Time when the worker lease expires
    leaseExpiresAt: {type: Date, default: null},

    // Time of the most recent execution attempt
    lastAttemptAt: {type: Date, default: null},

    // Job completion Information
    completedAt: {type: Date, default: null},

    // Dead-Letter Information
    deadLetterAt: {type: Date, default: null},

    // Most Recent Execution error
    lastError: {type: jobErrorSchema, default: null},
},
{
    timestamps: true,
    strict: "throw",
    collection: "jobs"
}
);

// Find pending jobs that are eligible for execution.
jobSchema.index({
  status: 1,
  availableAt: 1,
  priority: 1,
  createdAt: 1,
});

// Find processing jobs whose leases have expired.
jobSchema.index({
  status: 1,
  leaseExpiresAt: 1,
});

// Inspect dead-letter jobs.
jobSchema.index({
  status: 1,
  deadLetterAt: -1,
});

// Create or reuse the Job model.
const Job =
  mongoose.models.Job ||
  mongoose.model("Job", jobSchema);

export default Job;