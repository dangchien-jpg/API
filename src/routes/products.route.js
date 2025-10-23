import express from 'express'
import productsController  from '../app/controllers/ProductsController.controller.js'

const router = express.Router();

router.get('/show', productsController.show)
router.post('/store', productsController.store)
router.put('/update/:id', productsController.update)
router.delete('/destroy/:id', productsController.destroy)
router.delete('/:id/force-destroy', productsController.forceDestroy)
router.patch('/:id/restore', productsController.restore)
router.get('/:slug', productsController.showDetail)

export default router;