import {Router} from 'express'
import {getEntrenadores, getEntrenador, postEntrenador, putEntrenador, deleteEntrenador} 
from '../controllers/entrenadores.controller.js'

const router = Router()

router.get('/entrenadores', getEntrenadores)
router.get('/entrenador/:id', getEntrenador)
router.post('/entrenador', postEntrenador)
router.put('/entrenador/:id', putEntrenador)
router.delete('/entrenador/:id', deleteEntrenador)

export default router