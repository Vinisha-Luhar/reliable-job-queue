import {z} from "zod";

export const createJobSchema = z.object(
    {
        name: z.string().trim().min(1,"Job Name is Required").max(120, "Job Name cannot exceed 120 characters").regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/,"Job Name must use lowecase letters, numbers and hyphens"),
        payload: z.record(z.string(),z.unknown()).refine((value) => Object.keys(value).length <= 100, "Payload cannot contain more than 100 top level fields"),

    }
).strict();