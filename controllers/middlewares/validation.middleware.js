import { validation as VUser } from "../../validations/user-validations.js";
import { validation as VTask } from "../../validations/task-validations.js";

export const validationUserMiddleware = async (req, res, next) => {
  try {
    const newUser = req.body;
    const validate = VUser(newUser);
    if (!validate) {
      res.status(400).send("Formato de datos incorrecto. Verifique los datos.");
    } else {
      next();
    }
  } catch (error) {
    res.status(400).send(error.message);
  }
};

export const validationTaskMiddleware = async (req, res, next) => {
  try {
    const newTask = req.body;
    const validate = VTask(newTask);
    if (!validate) {
      res.status(400).send("Formato de datos incorrecto. Verifique los datos");
    } else {
      next();
    }
  } catch (error) {}
};
