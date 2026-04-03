import dns from "dns";
dns.setServers(["8.8.8.8","1.1.1.1"]);

import mongoose from "mongoose";

 mongoose.connect('mongodb+srv://grupo-03:grupo-03@cluster0.blryo.mongodb.net/NodeMod3Cohorte5')
.then(() => console.log(`conexion exitosa a MondoDB`))
.catch(error => console.error(`Error al conectarse a MongoDB:`, error));

//inserccion de documento
const superheroSchema = new mongoose.Schema({
    nombreSuperHeroe:{type: String, required: true },
    nombreReal:{type: String,required: true},
    edad: { type:Number,min: 0},
    planetaOrigen:{type: String, default: 'desconocido'},
    debilidad:String,
    poderes:[String],
    aliados:[String],
    enemigos:[String],
    createdAt:{type:Date,default:Date.now},
    creador:String
},{collection:'grupo-03'});

const SuperHero = mongoose.model('SuperHero',superheroSchema);

//funcion para agregar nuevo superheroe
async function insertSuperHero(){
    const hero = new SuperHero({
        nombreSuperHeroe:'Spiderman',
        nombreReal:'peter parker',
        edad: 25 ,
        planetaOrigen:'tierra',
        debilidad:'Radioactiva',
        poderes:['Trepar Paredes','Sentido Aracnido','Super Fuerza','Agilidad'],
        aliados:['Ironman'],
        enemigos:['Duende Verde'],
        creador:'stan lee'
    });
    await hero.save();
    console.log('superheroe insertado:', hero);
} 
insertSuperHero();

//Actualizar un Documento
async function updateSuperHero(nombreSuperHeroe){
    const result = await SuperHero.updateOne(
        {nombreSuperHeroe:nombreSuperHeroe},
        {$set:{edad:26}}
    );
    console.log('Resultado de la actualizacion:',result);
}
updateSuperHero('Spiderman');

//Eliminar un Documento
async function deleteSuperHero(nombreSuperHeroe){
    const result = await SuperHero.deleteOne({nombreSuperHeroe:nombreSuperHeroe});
    console.log('Superheroe eliminado:', result);
}
deleteSuperHero('Spiderman');

//Metodo Buscar Elemento
async function findSuperHeroes(){
    const heroes = await SuperHero.find({planetaOrigen:'Tierra'});
    console.log('SuperHeroes encontrados:',heroes);
} 
findSuperHeroes();







