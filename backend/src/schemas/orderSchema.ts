import { z } from 'zod'

export const createOrderSchema = z.object({
    body: z.object({
        table: z.number({ message: "O número da mesa é obrigatório" }).int().positive(),
        name: z.string().min(1, { message: "O nome do cliente é obrigatório" })
    })
})

export const addItemSchema = z.object({
    body: z.object({
        order_id: z.string({ message: "O pedido deve ser um texto" }).min(1, "Esse campo é obrigatório"),
        product_id: z.string({ message: "O produto deve ser um texto" }).min(1, "Esse campo é obrigatório"),
        amount: z.number().int("A quantidade deve ser um número inteiro").positive("A quantidade deve ser um número positivo"),
    })
})

export const removeItemSchema = z.object({
    query: z.object({
        item_id: z.string({ message: "Item Id deve ser uma string" }).min(1, "O Item_id é obrigatório")
    })
})

export const detailOrderSchema = z.object({
    query: z.object({
        order_id: z.string({ message: "Order ID deve ser uma string" }).min(1, "O order_id é obrigatório")
    })
})

export const SendOrderSchema = z.object({
    body: z.object({
        order_id: z.string({ message: "ID deve ser uma string" }).min(1, "O order_id é obrigatório"),
        name: z.string({ message: "O nome deve ser um texto" }).min(1, "O nome é obrigatório")
    })
})

export const FinishOrderSchema = z.object({
    body: z.object({
        order_id: z.string({message: "ID deve ser uma string"}).min(1, "O order_id é obrigatório")
    })
})

export const DeleteOrderSchema = z.object({
    query: z.object({
        order_id: z.string({message: "ID deve ser uma string"}).min(1, "O order_id é obrigatório")
    })
})