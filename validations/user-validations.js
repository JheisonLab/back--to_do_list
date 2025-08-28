import z from 'zod';

const schemeTask = z.object({
    name: z.string(),
    email: z.email(),
    password: z.string()
})

export function validation(object) {
    return schemeTask.safeParse(object)
}