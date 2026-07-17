import { z } from 'zod'

export const createUserSchema = z.object({
    body: z.object({
        name: z.string({ message: "O nome precisa ser um texto" }).min(3, "O nome precisa ter no mínimo 3 letras"),
        email: z.email({ message: "precisa ser um email" }),
        password: z.string({ message: "A senha é obrigatória" }).min(8, "A senha precisa ter no mínimo 8 caracteres")
    })
})

export const authUserSchema = z.object({
    body: z.object({
        email: z.email({ message: "Precisa ser um email" }),
        password: z.string({ message: "A senha é obrigatória" })
    })
})