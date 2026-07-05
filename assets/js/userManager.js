

const getUser = async () => {
    // 1. El link apunta a donde está guardado el archivo .json
    const URL_JSON = "https://jsonplaceholder.typicode.com/users"; 
    // 2. Fetch obtiene el archivo
    const result = await fetch(URL_JSON); 
    // 3. .json() convierte la respuesta a un objeto o array en JavaScript
    const data = await result.json(); 
    // Ahora 'data' es el array con los 10 usuarios
    console.log(data); 
    return data;
}

// Listar los nombres de todos los usuarios.
const showAllUser = async () => {
    const data = await getUser();
    console.log("--- Lista de Usuarios ---");
    
    data.forEach(user => {
        console.log(`Usuario: ${user.username} - Nombre: ${user.name}`);
    });
};

// Pedir el nombre de un usuario por prompt y mostrar por consola su información 
// básica (username y correo).
const getUserInfo = async () => { 
    const data = await getUser();
    const nombre = prompt("Ingrese el nombre del usuario:");
    const user = data.find(u => u.username.toLowerCase() === nombre?.toLowerCase());    
    if (user) {
        console.log(`Nombre: ${user.name}`);
        console.log(`Correo: ${user.email}`);
    } else {
        console.log("Usuario no encontrado.");
    }
}


//Pedir el nombre de un usuario por prompt y listar por consola su dirección
//[todos los campos].
const getUserAddress = async () => {
    const data = await getUser();
    const nombre = prompt("Ingrese el nombre del usuario:");
    const user = data.find(u => u.username.toLowerCase() === nombre?.toLowerCase());    
    if (user) {
        console.log("Dirección:");
        console.log(`Calle: ${user.address.street}`);
        console.log(`Suite: ${user.address.suite}`);
        console.log(`Ciudad: ${user.address.city}`);
        console.log(`Código postal: ${user.address.zipcode}`);
        console.log(`Geo: Latitud ${user.address.geo.lat}, Longitud ${user.address.geo.lng}`);
    } else {
        console.log("Usuario no encontrado.");
    }
}
 

//Pedir el nombre de un usuario por prompt y listar por consola su información
//avanzada (teléfono, sitio web y compañía [todos los campos])

const getUserAdvancedInfo = async () => {
    const data = await getUser();
    const nombre = prompt("Ingrese el nombre del usuario:");
    const user = data.find(u => u.username.toLowerCase() === nombre?.toLowerCase());    
    if (user) {
        console.log("Información avanzada:");
        console.log(`Teléfono: ${user.phone}`);
        console.log(`Sitio web: ${user.website}`);
        console.log(`Compañía: ${user.company.name}`);  
        console.log(`Catch Phrase: ${user.company.catchPhrase}, BS: ${user.company.bs}`);
    } else {
        console.log("Usuario no encontrado.");
    }
}


// Listar todas las compañías junto a su frase clase (catchphrase)
const showAllCompanies = async () => {
    const data = await getUser();
    console.log("Compañías y sus frases:");
    data.forEach(user => {
        console.log(`${user.company.name}: "${user.company.catchPhrase}"`);
    });
}       


// Listar los usuarios ordenados alfabéticamente por nombre
const showSortedUsers = async () => {
    const data = await getUser();
    const sortedUsers = data.sort((a, b) => a.name.localeCompare(b.name));
    console.log("Usuarios ordenados alfabéticamente:"); 
    sortedUsers.forEach(user => {
        console.log(user.name);
    });
}   

    

// CONEXIÓN DE BOTONES
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("btn-listar").addEventListener("click", showAllUser);
    document.getElementById("btn-basica").addEventListener("click", getUserInfo);
    document.getElementById("btn-direccion").addEventListener("click", getUserAddress);
    document.getElementById("btn-avanzada").addEventListener("click", getUserAdvancedInfo);
    document.getElementById("btn-companias").addEventListener("click", showAllCompanies);
    document.getElementById("btn-ordenados").addEventListener("click", showSortedUsers);
});
