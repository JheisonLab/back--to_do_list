import { UserService } from "../services/user.service.js";
import { comparePassword } from "../utils/hash.js";
import "dotenv/config";
import jwt from "jsonwebtoken";

export async function createUser(req, res) {
  const result = await UserService.create(req.user);
  if (result.success) {
    const token = jwt.sign(
      {
        name: result.data.name,
        email: result.data.email,
      },
      process.env.JWS_SECRET_KEY,
      {
        expiresIn: "1h",
      }
    );
    res
      .status(200)
      .cookie("access_token", token, {
        httpOnly: true,
      })
      .send({ result: result, token: token });
  } else {
    res.status(400).send(result);
  }
}

export async function getUserById(req, res) {
  const result = await UserService.getById(req.params.id);
  if (result.success) {
    res.status(200).send(result);
  } else {
    res.status(400).send(result);
  }
}

export async function updateUser(req, res) {
  const result = await UserService.update(req.params.id, req.user);
  if(result.success) {
    res.status(200).send(result);
  } else {
    res.status(404).send(result);
  }
}

export async function deleteUser(req, res) {
  const result = await UserService.delete(req.params.id);
  if (result.success) {
    res.status(200).send({ message: result.message });
  } else {
    res.status(404).send({ message: result.message });
  }
}

export async function loginUser(req, res) {
  const user = req.user;
  console.log("Obteniendo usuario de la base de datos...");
  const userDB = await UserService.getByEmail(user.email);
  if (userDB.success) {
    console.log("Usuario obtenido✅: ", userDB);
    console.log("Validando contraseña...");
    const passwordCorrect = await comparePassword(
      user.password,
      userDB.data.password
    );
    if (passwordCorrect) {
      console.log("La contraseña es correcta✅.");
      const token = jwt.sign(
        {
          name: userDB.data.name,
          email: userDB.data.email,
        },
        process.env.JWS_SECRET_KEY,
        {
          expiresIn: "1h",
        }
      );
      res
        .status(202)
        .cookie("access_token", token, {
          httpOnly: true,
          maxAge: 3600000, // 1 hora
        })
        .send({ message: "Login exitoso", token: token });
    } else {
      res.status(400).send({ message: "Contraseña incorrecta" });
    }
  } else {
    res.status(404).send({ message: userDB.message });
  }
}
