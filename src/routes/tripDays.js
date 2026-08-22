import { Router } from 'express'
import { dayController } from '../controllers/dayController.js'

// Usado como /viagens/:tripId/dias
const router = Router({ mergeParams: true })

router.get('/', dayController.listarPorViagem)
router.post('/', dayController.criar)

export default router
