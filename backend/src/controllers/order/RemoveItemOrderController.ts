import { Request, Response } from 'express'
import { RemoveItemOrderService } from '../../services/order/RemoveItemOrderService'

class RemoveItemOrderController {
    async handle(req: Request, res: Response) {
        const { item_id } = req.query

        const removeItem = new RemoveItemOrderService()

        const item = await removeItem.execute({
            item_id: item_id as string
        })

        res.json(item)
    }
}

export { RemoveItemOrderController }
