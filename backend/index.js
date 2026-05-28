const express = require('express');
const Asignatura = require('./models/Asignatura');
const Maestro = require('./models/Maestro')

const app = express();

app.use(express.json());

//**************************Metodos Asignatura********************************/
app.get('/asignaturas', async (req,res)=>{
    try {

        const asignaturas = await Asignatura.findAll();

        if(asignaturas.length > 0){
            return res.status(200).json({message: 'Success', data:asignaturas});
        }else{
            res.status(400).json({message: 'No se encontro asignatura'})
        }

    } catch (error){
        res.status(500).json({message: 'Error al obtener Asignatura',error: error.message});
    }
})

app.post('/asignaturas',async (req, res) => {
    try {

        const asignatura = await Asignatura.create(req.body);

    

        if(asignatura){
            return res.status(200).json({
                message: 'Asignatura creada correctamente',
                data: asignatura,
            });
        }
        else{
            res.status(400).json({
                message: 'Error al crear la asignatura',
                error: 'No se pudo crear la asignatura',
            });
        }



    } catch (error) {
        res.status(500).json({
            message: 'Error al crear la asignatura',
            error: error.message,
        });
    }
});

app.put('/asignaturas/:id',async (req, res) => {

    try {

        

        const asignatura = await Asignatura.update(req.body, {
            where: {
                idAsignatura: req.params.id,
            },
        });

        if(asignatura){
            return res.status(200).json({
                message: 'Asignatura actualizada correctamente',
                data: asignatura,
            });
        }
        else{
            res.status(400).json({
                message: 'Error al actualizar la asignatura',
                error: 'No se pudo actualizar la asignatura',
            });
        }
        
    } catch (error) {
        res.status(500).json({
            message: 'Error al actualizar la asignatura',
            error: error.message,
        });
    }


});

app.delete('/asignaturas/:id',async (req, res) => {
    try {

       
        const asignatura = await Asignatura.destroy({
            where: {
                idAsignatura: req.params.id,
            },
        });

        
        if(asignatura){
            return res.status(200).json({
                message: 'Asignatura eliminada correctamente',
                data: asignatura,
            });
        }
        else{
            res.status(400).json({
                message: 'Error al eliminar la asignatura',
                error: 'No se pudo eliminar la asignatura',
            });
        }
    } catch (error) {
        
        res.status(500).json({
            message: 'Error al eliminar la asignatura',
            error: error.message,
        });
    }
});

//--------------------------Metodos de Maestro----------------------------------

app.get('/maestros', async (req, res) => {
    try {
        const maestros = await Maestro.findAll();
        if (maestros.length > 0) {
            return res.status(200).json({ message: 'Success', data: maestros });
        } else {
            res.status(400).json({ message: 'No se encontraron maestros' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener Maestros', error: error.message });
    }
});

app.post('/maestros', async (req, res) => {
    try {
        const maestro = await Maestro.create(req.body);
        if (maestro) {
            return res.status(200).json({ message: 'Maestro creado correctamente', data: maestro });
        } else {
            res.status(400).json({ message: 'Error al crear el maestro' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error al crear el maestro', error: error.message });
    }
});

app.put('/maestros/:id', async (req, res) => {
    try {
        const maestro = await Maestro.update(req.body, {
            where: { idMaestro: req.params.id },
        });
        if (maestro) {
            return res.status(200).json({ message: 'Maestro actualizado correctamente', data: maestro });
        } else {
            res.status(400).json({ message: 'Error al actualizar el maestro' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error al actualizar el maestro', error: error.message });
    }
});

app.delete('/maestros/:id', async (req, res) => {
    try {
        const maestro = await Maestro.destroy({
            where: { idMaestro: req.params.id },
        });
        if (maestro) {
            return res.status(200).json({ message: 'Maestro eliminado correctamente', data: maestro });
        } else {
            res.status(400).json({ message: 'Error al eliminar el maestro' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar el maestro', error: error.message });
    }
});

app.listen(3000,()=>{
    console.log('Servidor escuchando en el puerto 5000');
})