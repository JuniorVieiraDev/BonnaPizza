import { Request, Response } from 'express'
import { CreateProductService } from '../../services/product/CreateProductService'

class CreateProductController {
    async handle(req: Request, res: Response) {

        const { name, price, description, category_id } = req.body

        if (!req.file) {
            throw new Error("Envie uma imagem")
        }

        const createProduct = new CreateProductService()

        const product = await createProduct.execute({
            name: name,
            price: parseInt(price),
            description: description,
            category_id: category_id,
            imageBuffer: req.file.buffer,
            imageName: req.file.originalname
        })

        //res.status(200).json({message: "Produto Criado"})
        res.json(product)
    }
}

export { CreateProductController }