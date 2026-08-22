import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import usersRouter from './routes/users.js'
import loginRouter from './routes/login.js'
import tripsRouter from './routes/trips.js'
import daysRouter from './routes/days.js'
import placesRouter from './routes/places.js'
import { logger } from './middleware/logger.js'
import { errorHandler } from './middleware/errorHandler.js'

const app = express()

app.use(cors())
app.use(express.json())
app.use(logger)

app.use('/usuarios', usersRouter)
app.use('/login', loginRouter)
app.use('/viagens', tripsRouter)
app.use('/dias', daysRouter)
app.use('/lugares', placesRouter)

app.get('/', (req, res) => {
    res.json({
        api: 'TripList API',
        versao: '1.0.0',
        rotas: [
            '/usuarios',
            '/login',
            '/viagens',
            '/viagens/:tripId/dias',
            '/dias/:id',
            '/dias/:dayId/lugares',
            '/lugares/:id',
        ],
    })
})

app.use(errorHandler)

export default app
