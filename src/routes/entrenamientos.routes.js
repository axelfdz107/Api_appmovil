import {Router} from 'express'
import {getEntrenamientos, getEntrenamiento, postEntrenamiento, putEntrenamiento, deleteEntrenamiento} 
from '../controllers/entrenamientos.controller.js'

const router = Router()

router.get('/entrenamientos', getEntrenamientos)
router.get('/entrenamiento/:id', getEntrenamiento)
router.post('/entrenamiento', postEntrenamiento)
router.put('/entrenamiento/:id', putEntrenamiento)
router.delete('/entrenamiento/:id', deleteEntrenamiento)

export default router