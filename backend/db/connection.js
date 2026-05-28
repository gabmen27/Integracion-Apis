const {Sequelize} = require ('sequelize');

const sequelize = new Sequelize(
    'universidad',
    'root',
    'g@brielMendez23**',
    {
        host:'localhost',
        port: 3306,
        dialect: 'mysql',
    }
);

sequelize.authenticate()
    .then(()=>console.log('Conexion existosa'))
    .catch(err =>{
        console.log('Error de connexion',err);
});

module.exports = sequelize;