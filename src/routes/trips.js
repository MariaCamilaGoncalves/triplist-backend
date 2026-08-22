import { Router } from 'express'
import { tripController } from '../controllers/tripController.js'
import tripDaysRouter from './tripDays.js'

const router = Router()

router.get('/', tripController.listarPorUsuario)  // ?userId=1
router.get('/:id', tripController.buscarPorId)
router.post('/', tripController.criar)
router.delete('/:id', tripController.remover)
router.use('/:tripId/dias', tripDaysRouter)

export default router
