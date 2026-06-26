class Tarea {
    constructor(id, titulo, completada){
        this.id = id;
        this.titulo = titulo;
        this.completada = completada;
    }
    
    toggleEstado() {
        this.completada = !this.completada;
    }
}

class GestorTareas {
    constructor(){
        this.tareas = [];
        this.contadorIds = 0;
    }
    
    agregarTarea(titulo){
        this.contadorIds++;
        const tarea = new Tarea(this.contadorIds, titulo, false);
        this.tareas.push(tarea);
    }
    
    listarTareas(){
        this.tareas.forEach(tarea => {
            console.log(`ID: ${tarea.id}, Título: ${tarea.titulo}, Completada: ${tarea.completada}`);
        });
    }
    
    buscarPorTitulo(titulo){
        return this.tareas.find(tarea => tarea.titulo === titulo);
    }
    
    listarCompletadas(){
        return this.tareas.filter(tarea => tarea.completada === true);
    }
}

function cargarTareas() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const exito = true;

            if (exito) {
                resolve([
                    { id: 1, titulo: "Tarea 1", completada: false },
                    { id: 2, titulo: "Tarea 2", completada: true },
                    { id: 3, titulo: "Tarea 3", completada: false }
                ]);
            } else {
                reject("Error al cargar las tareas");
            }
        }, 2000);
    });
}

async function main() {
    try {
        console.log("Cargando tareas y usuarios en paralelo...");
        const [tareasInicial, usuarios] = await Promise.all([
            cargarTareas(),
            cargarUsuarios()
        ]);
        console.log("Tareas y usuarios cargados correctamente");
        console.log("Usuarios cargados:", usuarios);
        
        const gestor = new GestorTareas();
        
        tareasInicial.forEach(tarea => {
            gestor.agregarTarea(tarea.titulo);
            if (tarea.completada) {
                gestor.tareas[gestor.tareas.length - 1].toggleEstado();
            }
        });
        
        console.log("\n--- Tareas iniciales ---");
        gestor.listarTareas();
        
        console.log("\n--- Agregando Tarea 4 ---");
        gestor.agregarTarea("Tarea 4");
        
        console.log("\n--- Tareas después de agregar Tarea 4 ---");
        gestor.listarTareas();
        
        console.log("\n--- Tareas completadas ---");
        const completadas = gestor.listarCompletadas();
        completadas.forEach(tarea => {
            console.log(`ID: ${tarea.id}, Título: ${tarea.titulo}`);
        });
        const soloTitulos = gestor.tareas.map(tarea => tarea.titulo);
        console.log("\n--- Títulos de las tareas ---");
        console.log(soloTitulos);
        
    } catch (error) {
        console.error(error);
    }
}

function cargarUsuarios() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve([
                { id: 1, nombre: "Ana"},
                { id: 2, nombre: "Juan"}
            ]);
        }, 2000);
    });
}

main();