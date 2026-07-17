import { Request, Response } from 'express'
import { SendOderService } from '../../services/order/SendOrderService'


class SendOderController {
    async handle(req: Request, res: Response) {
        const { order_id, name } = req.body

        const sendOrder = new SendOderService()

        const order = await sendOrder.execute({
            name: name,
            order_id: order_id
        })

        res.json(order)

    }
}

export { SendOderController }