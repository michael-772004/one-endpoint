import {z} from "zod"

export const todoRequest = z.object({
    title : z.string(),
    description : z.string(),
    isCompleted : z.boolean().optional()
})

export const todoResponse = z.object({
    id : z.string(),
    title : z.string(),
    description : z.string(),
    isCompleted : z.boolean(),
    date : z.string()
})