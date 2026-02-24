use('mi_base_de_datos_cristian');

db.usuarios.insertOne({
    nombre:"Rosales",
    edad:67,
    email:"rosales@gmail.com",
    isActive: false,
    saldo: 12.09,
    fechaRegistro: new Date(),
    genero: "Masculino",
    ciudad: "Guadalajara",
    idiomas: ["Español", "Ingles"],
    numerosTelefono:["81 82 89 2892", "81 28 32 3238"]
});