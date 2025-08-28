import { User } from "../models/user.model.js";

export class UserService {
  static async create(user) {
    const exist = await User.findOne({
      where: {
        email: user.email,
      },
    });
    if (exist) {
      return {
        success: false,
        message: "Ya existe un usuario creado con ese email.",
        data: null,
      };
    } else {
      return {
        success: true,
        message: "Se puede crear el usuario.",
        data: await User.create(user),
      };
    }
  }

  static async getByEmail(email) {
    const user = await User.findOne({
      where: {
        email: email,
      },
    });

    if (user) {
      return {
        success: true,
        message: "Usuario obtenido correctamente.",
        data: user,
      };
    } else {
      return {
        success: false,
        message: "No se encontró el usuario.",
        data: user,
      };
    }
  }

  static async getById(id) {
    const user = await User.findOne({
      where: {
        id: id,
      },
    });

    if (user) {
      return {
        success: true,
        message: "Usuario obtenido correctamente.",
        data: user,
      };
    } else {
      return {
        success: false,
        message: "No se encontró el usuario.",
        data: user,
      };
    }
  }

  static async update(id, updatedTask) {
    return User.update(updatedTask, {
      where: {
        id: id,
      },
    });
  }

  static async delete(id) {
    const userDestroy = await User.findOne({
      where: {
        id: id,
      },
    });
    if(userDestroy) {
        return {
            success: true,
            message: "Usuario eliminado exitosamente",
            data: userDestroy.destroy()
        }
    } else {
        return {
            success: false,
            message: "No hubieron coincidencias. No se pudo eliminar el usuario",
            data: null
        }
    }
  }
}
