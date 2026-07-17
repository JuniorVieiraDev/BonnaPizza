import { compare } from "bcryptjs"
import prismaClient from "../../prisma"
import { sign } from 'jsonwebtoken'

interface AuthUserServiceProps {
    email: string
    password: string
}

class AuthUserService {
    async execute({ email, password }: AuthUserServiceProps) {
        const user = await prismaClient.user.findFirst({
            where: {
                email: email
            }
        })

        //verificar se o user existe
        if (!user) {
            throw new Error("Verifique os campos e tente novamente (email)")
        }

        //verificar se a senha está certa
        const passwordMatch = await compare(password, user.password)

        if (!passwordMatch) {
            throw new Error("Verifique os campos e tente novamente (senha)")
        }

        //gerar token jwt
        const token = sign({
            name: user.name,
            email: user.email,
        }, process.env.JWT_SECRET as string, {
            subject: user.id,
            expiresIn: "30d"
        })

        return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: token,
        }
    }
}

export { AuthUserService }