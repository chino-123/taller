//ejercicio array y objetos
//1.arrays
//cerar una lista de tus tres comidas favoritas
let comidasFavoritas = ['Pizza', 'Sushi', 'Tacos'];
//escribir 2.objeto con tres propiedades
let persona = {
    nombre: 'Juan',
    edad: 30,
    ciudad: 'Madrid',
    habilidades: ['programación', 'dibujo', 'cocina'],
    estatura: 1.75,
    programador: true,
};

//como accedo a la propiedad nombre de mi objeto persona
console.log(persona.nombre); // Output: Juan

//como accedo a las propiedad de habilidades objeto persona
console.log(persona.habilidades); // Output: ['programación', 'dibujo',

//como puedo acceder a la segunda habilidad objeto persona
console.log(persona.habilidades[1]); // Output: dibujo

//3. array de objetos
//crea una lista de tres alumnos (objetos) con nombre y caqlificacion
let alumnos = [
    { nombre: 'Ana', calificacion: 85 },
    { nombre: 'Luis', calificacion: 92 },
    { nombre: 'Marta', calificacion: 78 },
{ nombre: 'Carlos'},
];
// escribe en bucle que recorra el array de alumnos e imprma solo los que tengan una calificacion mayor a 80
for (let i = 0; i < alumnos.length; i++) {
    if (alumnos[i].calificacion > 80) {
        console.log(alumnos[i].nombre + ' tiene una calificación mayor a 80.');
    }
}; 
