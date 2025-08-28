import { User } from "../models/user.model.js"; // Assuming User model is defined in User.js
import { Task } from "../models/task.model.js"; // Assuming Task model is defined in Task.js

export const relations = () => {
  User.hasMany(Task, {
    foreignKey: "userId",
    sourceKey: "id",
  });

  Task.belongsTo(User, {
    foreignKey: "userId",
    targetKey: "id",
  });
};
