
import productsRouter from './products.route.js'

const route = (app) => {
    app.use('/products',productsRouter)
}

export default route;