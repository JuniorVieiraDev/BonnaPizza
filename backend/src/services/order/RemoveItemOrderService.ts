import prismaClient from '../../prisma'

interface RemoveItemProps {
    item_id: string
}

class RemoveItemOrderService {
    async execute({ item_id }: RemoveItemProps) {
        try {
            const itemExist = await prismaClient.item.findFirst({
                where: {
                    id: item_id
                }
            })

            if (!itemExist) {
                throw new Error("Item não encontrado")
            }


            //const item = await prismaClient.item.delete({

            await prismaClient.item.delete({
                where: {
                    id: item_id
                }
            })

            //return item
            return { message: "Item removido com sucesso" }
        } catch (error) {
            console.log(error)
            throw new Error("Erro ao deletar produto")
        }
    }
}

export { RemoveItemOrderService }
