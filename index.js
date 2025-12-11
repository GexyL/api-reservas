require('dotenv').config(); 
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// conexión a mongo
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Conectado a MongoDB'))
    .catch(err => console.error('Error conectando a Mongo:', err));


// medelo de datos
const ReservaSchema = new mongoose.Schema({
    nombreCliente: String,
    numHabitacion: String,
    fecha: String, 
});
const Reserva = mongoose.model('Reserva', ReservaSchema);

// crud

// lee las reservas
app.get('/reservas', async (req, res) => {
    const reservas = await Reserva.find();
    res.json(reservas);
});

// crea una nueva reserva
app.post('/reservas', async (req, res) => {
    const nuevaReserva = new Reserva(req.body);
    await nuevaReserva.save();
    res.json(nuevaReserva);
});

// editar
app.put('/reservas/:id', async (req, res) => {
    const reservaActualizada = await Reserva.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(reservaActualizada);
});

// eliminar 
app.delete('/reservas/:id', async (req, res) => {
    await Reserva.findByIdAndDelete(req.params.id);
    res.json({ message: 'Reserva eliminada' });
});

// inicia el servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});