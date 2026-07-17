import prismaClient from '../../prisma'

interface SendOderProps {
    name: string,
    order_id: string
}

class SendOderService {
    async execute({ name, order_id }: SendOderProps) {
        try {

            const order = await prismaClient.order.findFirst({
                where: {
                    id: order_id
                }
            })

            if (!order) {
                throw new Error("Erro ao enviar pedido")
            }

            const updateOrder = await prismaClient.order.update({
                where: {
                    id: order_id
                },
                data: {
                    draft: false,
                    name: name
                },
                select: {
                    id: true,
                    table: true,
                    name: true,
                    draft: true,
                    status: true,
                    createdAt: true
                }
            })

            return updateOrder

        } catch (error) {
            console.log(error)
            throw new Error("Erro ao enviar pedido")
        }
    }
}

export { SendOderService }