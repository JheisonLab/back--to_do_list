import express from 'express';
import { conexionAndTablesAndRelations } from '../db/createTables.js';
import { routerUser } from '../routes/user.route.js';
import { routerTask} from '../routes/task.route.js'
import 'dotenv/config'

const app = express();
app.use(express.json())

app.use('/user', routerUser);
app.use('/task', routerTask);

const PORT = process.env.PORT_SERVER;
app.listen(PORT, () => {
    conexionAndTablesAndRelations();
    console.log(`Servidor corriendo en el puerto ${PORT} ✅`);
})
