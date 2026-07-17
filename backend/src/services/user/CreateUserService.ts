import prismaClient from '../../prisma/index'
import {hash} from 'bcryptjs'

interface CreateUserProps {
    name: string
    email: string
    password: string
}

class CreateUserService { //aqui vai ter a lógica
    async execute({ name, email, password }: CreateUserProps) {

        const userAlreadyExists = await prismaClient.user.findFirst({
            where: {
                email: email
            }
        })

        if (userAlreadyExists) {
            throw new Error("Usuário já existente")
        }

        const passwordhash = await hash(password, 8)

        const user = await prismaClient.user.create({
            data: {
                name: name,
                email: email,
                password: passwordhash
            },
            select: { //aqui vai retornar só isso em vez de retornar o user todo
                id: true,
                name: true,
                email: true,
                createdAt: true,
                role: true
            }
        })

        return user
    }
}

export { CreateUserService }