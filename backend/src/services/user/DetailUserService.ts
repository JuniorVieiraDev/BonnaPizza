import prismaClient from '../../prisma'

class DetailUserService {
    async execute(user_id: string) {

        try {
            const user = await prismaClient.user.findFirst({
                where: {
                    id: user_id
                },
                select: { //aqui vai retornar só isso em vez de retornar o user todo
                    id: true,
                    name: true,
                    email: true,
                    role: true,
                    createdAt: true,
                }
            })

            if (!user) {
                throw new Error("Usuário não encontrado")
            }

            return user
        } catch (err) {
            console.log(err)
            throw new Error("Usuário não encontrado")
        }
    }
}

export { DetailUserService }