const { DataTypes } = require('sequelize');
const sequilize = require('../db/connection');


const Maestro = sequilize.define('Maestro',{
    idMaestro:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    nombre:{ 
        type: DataTypes.STRING,
    },
    especialidad: {
        type: DataTypes.INTEGER,
    },
    idEstudiante:{
        type: DataTypes.INTEGER,
    },
    estado:{
        type: DataTypes.INTEGER,
    }
},{
  tableName: 'Maestro',
  timestamps: false,  
});


module.exports = Maestro;
