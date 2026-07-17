import { Request, Response, NextFunction } from 'express'
import { verify } from 'jsonwebtoken'

interface PayLoad {
    sub: string
}

export function isAutenticated(req: Request, res: Response, next: NextFunction) {

    const authToken = req.headers.authorization

    if (!authToken) {
        res.status(401).json({
            error: "Token não fornecido ou expirado"
        })
    }

    const [, token] = authToken?.split(" ")
    //console.log(token)

    try {
        const { sub } = verify(token!, process.env.JWT_SECRET as string) as PayLoad

        req.user_id = sub

        next()

    } catch (err) {
        res.status(401).json({
            error: "Token inválido"
        })
    }

}