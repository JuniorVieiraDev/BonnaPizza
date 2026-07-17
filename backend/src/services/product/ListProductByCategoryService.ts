import prismaClient from '../../prisma'

interface ListProductByCategoryRequest {
    category_id: string
}

class ListProductByCategoryService {
    async execute({ category_id }: ListProductByCategoryRequest) {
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
                    category_id: category_id
                },
                orderBy: {
                    createdAt: 'desc'
                }
            })

            return products

        } catch (err) {
            throw new Error("Falha ao listar produtos da categoria")
        }
    }
}

export { ListProductByCategoryService }
