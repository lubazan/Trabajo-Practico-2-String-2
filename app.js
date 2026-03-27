
 const mongoose = require('mongoose');

 mongoose.connect('mongodb+srv://grupo-03:grupo-03@cluster0.blryo.mongodb.net/NodeMod3Cohorte5')
.then(() => console.log(`conexion exitosa a MondoDB`))
.catch(error => console.error(`Error al conectarse a MongoDB:`, error));





