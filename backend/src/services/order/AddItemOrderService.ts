import prismaClient from '../../prisma'

interface ItemProps {
    order_id: string
    product_id: string
    amount: number
}

class AddItemOrderService {
    async execute({ order_id, amount, product_id }: ItemProps) {
        try {
            const orderExist = await prismaClient.order.findFirst({
                where: {
                    id: order_id
                }
            })

            if (!orderExist) {
                throw new Error("Order não encontrada")
            }


            const productExist = await prismaClient.product.findFirst({
                where: {
                    id: product_id,
                    //disabled: false
                }
            })

            if (!productExist) {
                throw new Error("Produto não encontrado")
            }


            const item = await prismaClient.item.create({
                data: {
                    order_id: order_id,
                    product_id: product_id,
                    amount: amount
                },
                select: {
                    id: true,
                    amount: true,
                    order_id: true,
                    product_id: true,
                    createdAt: true,
                    product: {
                        select: {
                            id: true,
                            name: true,
                            price: true,
                            description: true,
                            banner: true
                        }
                    }
                }
            })

            return item

        } catch (error) {
            console.log(error)
            throw new Error("Erro ao fazer pedido")
        }
    }
}

export { AddItemOrderService }