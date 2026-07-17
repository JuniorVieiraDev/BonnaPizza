import { Readable } from "stream"
import prismaClient from "../../prisma"
import cloudinary from "../../config/cloudinary"

interface CreateProductProps {
    name: string,
    price: number,
    description: string,
    category_id: string,
    imageBuffer: Buffer,
    imageName: string
}

class CreateProductService {
    async execute({ name, category_id, description, imageBuffer, imageName, price }: CreateProductProps) {

        const categoryExist = await prismaClient.category.findFirst({
            where: {
                id: category_id
            }
        })

        if (!categoryExist) {
            throw new Error("Categoria não encontrada")
        }

        let bannerURL = ""

        try {

            const result = await new Promise<any>((resolve, reject) => {
                const uploadStream = cloudinary.uploader.upload_stream({
                    folder: "products",
                    resource_type: "image",
                    public_id: `${Date.now()} - ${imageName.split(".")[0]}`
                }, (error, result) => {
                    if (error) reject(error)
                    else resolve(result)
                })

                const bufferStream = Readable.from(imageBuffer)
                bufferStream.pipe(uploadStream)
            })

            bannerURL = result.secure_url

        } catch (error) {
            throw new Error("Erro ao fazer upload na imagem, tente novamente")
        }

        const product = await prismaClient.product.create({
            data: {
                name: name,
                price: price,
                description: description,
                banner: bannerURL,
                category_id: category_id
            },
            select: {
                id: true,
                name: true,
                price: true,
                description: true,
                banner: true,
                category_id: true,
                createdAt: true
            }
        })

        return product
    }
}

export { CreateProductService }