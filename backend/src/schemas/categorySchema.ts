import { z } from 'zod'

export const createCategorySchema = z.object({
    body: z.object({
        name: z.string({ message: "A Categoria precisa ser um texto" }).min(3, "O nome da categoria precisa ter no mínimo 3 letras"),
    })
})