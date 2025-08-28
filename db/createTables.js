import { Task } from "../models/task.model.js";
import { User } from "../models/user.model.js";
import { conection } from "./conection.js";
import { relations } from "./relations.js";

export const conexionAndTablesAndRelations = () => {
    conection().then(() => {
        console.info("Conexión a la base de datos. Creando relaciones...");
        relations();
        console.info("Relaciones establecidas correctamente✅. Sincronizando modelos...");
        User.sync();
        Task.sync();
        console.info("Modelos sincronizados correctamente✅.");
        console.info("Conexión exitosa✅.")
    })
    .catch((e) => {
        console.log(e)
        console.error("Error en la conexión del servidor a la base de datos❌.");
    });
}
