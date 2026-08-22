import { Router } from 'express'
import { dayController } from '../controllers/dayController.js'
import dayPlacesRouter from './dayPlaces.js'

// Usado como /dias/:id  e  /dias/:dayId/lugares
const router = Router()

router.get('/:id', dayController.buscarPorId)
router.delete('/:id', dayController.remover)
router.use('/:dayId/lugares', dayPlacesRouter)

export default router
