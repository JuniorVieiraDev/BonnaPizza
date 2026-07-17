import prismaClient from '../../prisma'

interface ListProductRequest {
    disabled?: string
}

class ListProductService {
    async execute({ disabled }: ListProductRequest) {
        try {
            const products = await prismaClient.product.findMany({
                select: {
                    id: true,
                    name: true,
                    price: true,
                    description: true,
                    banner: true,
                    disabled: true,
                    category_id: true,
                    createdAt: true
                },
                where: {
                    disabled: disabled === "true" ? true : false
                },
                orderBy: {
                    createdAt: 'desc'
                }
            })

            return products

        } catch (err) {
            throw new Error("Falha ao listar produtos")
        }
    }
}

export { ListProductService }
