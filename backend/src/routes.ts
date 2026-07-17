import { Router } from 'express'
import multer from 'multer'
import uploadConfig from './config/multer'
import { CreateUserController } from './controllers/user/CreateUserController'
import { validateSchema } from './middlewares/validateSchema'
import { createUserSchema, authUserSchema } from './schemas/userSchema'
import { AuthUserController } from './controllers/user/AuthUserController'
import { DetailUserController } from './controllers/user/DetailUserController'
import { isAutenticated } from './middlewares/isAutenticated'
import { isAdmin } from './middlewares/isAdmin'
import { CreateCategoryController } from './controllers/category/CreateCategoryController'
import { ListCategoryController } from './controllers/category/ListCategoryController'
import { createCategorySchema } from './schemas/categorySchema'
import { CreateProductController } from './controllers/product/CreateProductController'
import { ListProductController } from './controllers/product/ListProductController'
import { ListProductByCategoryController } from './controllers/product/ListProductByCategoryController'
import { createProductSchema, listProductSchema, listProductByCategorySchema } from './schemas/productShema'
import { DeleteProductControlle } from './controllers/product/DeleteProductController'
import { CreateOrderController } from './controllers/order/CreateOrderController'
import { addItemSchema, createOrderSchema, DeleteOrderSchema, detailOrderSchema, FinishOrderSchema, removeItemSchema, SendOrderSchema } from './schemas/orderSchema'
import { ListOrdersController } from './controllers/order/ListOrdersController'
import { AddItemController } from './controllers/order/AddItemOrderController'
import { RemoveItemOrderController } from './controllers/order/RemoveItemOrderController'
import { DetailOrderController } from './controllers/order/DetailOrderController'
import { SendOderController } from './controllers/order/SendOrderController'
import { FinishOrderController } from './controllers/order/FinishOrderController'
import { DeleteOrderController } from './controllers/order/DeleteOrderController'

const router = Router()
const upload = multer(uploadConfig)
//rotas users
router.post("/users", validateSchema(createUserSchema), new CreateUserController().handle)

router.post("/session", validateSchema(authUserSchema), new AuthUserController().handle)

router.get("/me", isAutenticated, new DetailUserController().handle)

router.post("/category", isAutenticated, isAdmin, validateSchema(createCategorySchema), new CreateCategoryController().handle)

router.get("/category", isAutenticated, new ListCategoryController().handle)

router.get("/category/product", isAutenticated, validateSchema(listProductByCategorySchema), new ListProductByCategoryController().handle)

router.post("/product", isAutenticated, isAdmin, upload.single('file'), validateSchema(createProductSchema), new CreateProductController().handle)

router.get("/products", isAutenticated, validateSchema(listProductSchema), new ListProductController().handle)

router.delete("/product", isAutenticated, isAdmin, new DeleteProductControlle().handle)

router.post("/order", isAutenticated, validateSchema(createOrderSchema), new CreateOrderController().handle)

router.delete("/order", isAutenticated, validateSchema(DeleteOrderSchema), new DeleteOrderController().handle)

router.get("/orders", isAutenticated, new ListOrdersController().handle)

router.post("/order/add", isAutenticated, validateSchema(addItemSchema), new AddItemController().handle)

router.delete("/order/remove", isAutenticated, validateSchema(removeItemSchema), new RemoveItemOrderController().handle)

router.get("/order/detail", isAutenticated, validateSchema(detailOrderSchema), new DetailOrderController().handle)

router.put("/order/send", isAutenticated, validateSchema(SendOrderSchema), new SendOderController().handle)

router.put("/order/finish", isAutenticated, validateSchema(FinishOrderSchema), new FinishOrderController().handle)

export { router } 