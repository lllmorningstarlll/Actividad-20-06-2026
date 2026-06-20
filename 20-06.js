let users = [];

function instructions() {
    console.log("\n~~~ Bienvenid@ ~~~");
    console.log("Para elegir, escribe: menu(NUMERO) y presiona Enter");
    console.log("1. Registrar -> menu(1, 'ID', 'Nombre', 'Cargo', Salario, 'Área')");
    console.log("2. Listar -> menu(2)");
    console.log("3. Buscar -> menu(3, 'ID')");
    console.log("4. Total -> menu(4)");
    console.log("5. Salir -> menu(5)");
}

function menu(opcion, id, nombre, cargo, salario, area) {
    if (opcion === 1) {
        users.push({ id, nombre, cargo, salario, area });
        console.log("Guardado: " + nombre);
    } 
    
    else if (opcion === 2) {
        if (users.length === 0) {
            console.log("La lista está vacía.");
        } else {
            console.log("\n~~~ Lista de usuarios registrados ~~~");
            for (let i = 0; i < users.length; i = i + 1) {
                let us = users[i];
                console.log((i + 1) + ". " + us.nombre + " [" + us.cargo + "]");
            }
        }
    } 
    
    else if (opcion === 3) {
        let found = users.find(us => us.id === id);
        if (found) {
            console.log("Encontrado:", found);
        } else {
            console.log("No se encontró el ID: " + id);
        }
    } 
    
    else if (opcion === 4) {
        console.log("📊 Cantidad total: " + users.length);
    } 
    
    else if (opcion === 5) {
        users = [];
        console.clear();
        console.log("~~~ Sistema cerrado, Que tenga un buen dia ~~~ ");
    } 
    
    else {
        console.log(" Opción no válida. Elige de 1 a 5.");
    }
}

instructions();