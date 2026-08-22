import { Router } from 'express'
import { placeController } from '../controllers/placeController.js'

// Usado como /lugares/:id (editar ou remover um lugar específico)
const router = Router()

router.put('/:id', placeController.atualizar)
router.delete('/:id', placeController.remover)

export default router
