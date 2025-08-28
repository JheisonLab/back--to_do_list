import { success } from "zod";
import { Task } from "../models/task.model.js";

export class TaskService {
  static async create(task) {
    try {
      const taskSaved = await Task.create(Task);
      return {
        success: true,
        message: "Tarea creada exitosamente",
        data: taskSaved,
      };
    } catch (error) {
      return {
        success: false,
        message: "Hubo un error al intentar crear la tarea.",
        error: error.message,
      };
    }
  }

  static async getAll() {
    try {
      const result = await Task.findAll();
      return {
        success: true,
        message: "Tareas obtenidas exitosamente.",
        data: result,
      };
    } catch (error) {
      return {
        success: false,
        message: "Error al obtener todas las tareas.",
        error: error.message,
      };
    }
  }

  static async getById(id) {
    try {
      const result = await Task.findOne({
        where: {
          id: id,
        },
      });
      if (result) {
        return {
          success: true,
          message: "Tarea obtenida exitosamente.",
          data: result,
        };
      } else {
        return {
          success: true,
          message: "No se encontró la tarea.",
          data: null,
        };
      }
    } catch (error) {
      return {
        success: false,
        message: "Error al obtener todas las tareas.",
        error: error.message,
      };
    }
  }

  static async getByUserId(userId) {
    try {
      const result = await Task.findAll({
        where: {
          userId: userId,
        },
      });
      if (result) {
        return {
          success: true,
          message: "Tareas obtenidas exitosamente.",
          data: result,
        };
      } else {
        return {
          success: true,
          message: "No se encontraron tareas asociadas a ese usuario.",
          data: null,
        };
      }
    } catch (error) {
      return {
        success: false,
        message: "Error al obtener todas las tareas.",
        error: error.message,
      };
    }
  }

  static async updateEstado(id, status) {
    try {
      const result = await Task.update(
        {
          status: status,
        },
        {
          where: {
            id: id,
          },
        }
      );
      if (result != 0) {
        return {
          success: true,
          message: "Tarea actualizada correctamente.",
          data: result,
        };
      } else {
        return {
          success: true,
          message: "No se encontró la tarea.",
          data: null,
        };
      }
    } catch (error) {
      return {
        success: false,
        message: "Error al actualizar la tarea.",
        error: error.message,
      };
    }
  }

  static async updateActive(id, active) {
    try {
      const result = await Task.update(
        {
          active: active,
        },
        {
          where: {
            id: id,
          },
        }
      );
      if (result != 0) {
        return {
          success: true,
          message: "Tarea actualizada correctamente.",
          data: result,
        };
      } else {
        return {
          success: true,
          message: "No se encontró la tarea.",
          data: null,
        };
      }
    } catch (error) {
      return {
        success: false,
        message: "Error al actualizar la tarea.",
        error: error.message,
      };
    }
  }

  static async updateDesciption(id, description) {
    try {
      const result = await Task.update(
        {
          description: description,
        },
        {
          where: {
            id: id,
          },
        }
      );
      if (result != 0) {
        return {
          success: true,
          message: "Tarea actualizada correctamente.",
          data: result,
        };
      } else {
        return {
          success: true,
          message: "No se encontró la tarea.",
          data: null,
        };
      }
    } catch (error) {
      return {
        success: false,
        message: "Error al actualizar la tarea.",
        error: error.message,
      };
    }
  }

  static async delete(id) {
    try {
      const result = Task.destroy({
        where: {
          id: id,
        },
      });
      if (result != 0) {
        return {
          success: true,
          message: "Tarea eliminada correctamente.",
          data: result,
        };
      } else {
        return {
          success: true,
          message: "No se encontró la tarea.",
          data: null,
        };
      }
    } catch (error) {
      return {
        success: false,
        message: "Error al eliminar la tarea.",
        error: error.message,
      };
    }
  }
}
