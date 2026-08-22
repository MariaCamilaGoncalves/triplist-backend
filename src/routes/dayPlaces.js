import { Router } from 'express'
import { placeController } from '../controllers/placeController.js'

// Usado como /dias/:dayId/lugares
const router = Router({ mergeParams: true })

router.get('/', placeController.listarPorDia)
router.post('/', placeController.criar)

export default router
