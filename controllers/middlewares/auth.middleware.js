import jwt from "jsonwebtoken";
import "dotenv/config";

export const authMiddleware = async (req, res, next) => {
  let token;
  try {
    token = req.headers.cookie.replace("access_token=", "");
  } catch {
    res.status(400).send("Acceso no autorizado.");
  }
  if (token) {
    try {
      console.log("PROBANDO TOKEN");
      const data = jwt.verify(token, process.env.JWS_SECRET_KEY);
      if(data) {
        req.user = req.body
        next();
      } else {
        res.status(401).send({ message: "Acceso no autorizado." });
      }
    } catch (error) {
      res.status(401).send({ message: "Acceso no autorizado." });
    }
  }
};
