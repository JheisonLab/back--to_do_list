import z from 'zod';
import { id } from 'zod/locales';

const schemeTask = z.object({
    description: z.string(),
    state: z.string(),
    active: z.boolean()
})

export function validation(object) {
    return schemeTask.safeParse(object)
}