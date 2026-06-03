import express from 'express'
import indexRoutes from './routes/index.routes.js'
import entrenadoresRoutes from './routes/entrenadores.routes.js'
import clientesRoutes from './routes/clientes.routes.js'
import entrenamientosRoutes from './routes/entrenamientos.routes.js'


const app = express()

app.use(express.json())
app.use('/', indexRoutes)
app.use('/', entrenadoresRoutes)
app.use('/', clientesRoutes)
app.use('/', entrenamientosRoutes)

app.use((req, res) => {
    res.status(404).json({message: "Ruta no encontrada"})
})

app.listen(3000)
console.log('Servidor corriendo en el puerto 3000')