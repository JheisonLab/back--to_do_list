import { TaskService } from "../services/task.service.js";

export async function createTask(req, res) {
  const result = await TaskService.create(req.body);
  if(result.success) {
    res.status(200).send(result);
  } else {
    res.status(400).send(result);
  }
}

export async function getAllTasks(req, res) {
  const result = await TaskService.getAll();
  if(result.success) {
    res.status(200).send(result);
  } else {
    res.status(400).send(result);
  }
}

export async function getByIdTask(req, res) {
  const result = await TaskService.getById(req.params.id);
  if(result.success) {
    res.status(200).send(result);
  } else {
    res.status(404).send(result);
  }
}

export async function getByUserIdTask(req, res) {
  const result = await TaskService.getByUserId(req.params.idUser);
  if(result.success) {
    res.status(200).send(result);
  } else {
    res.status(404).send(result);
  }
}

export async function updateStatusTask(req, res) {
  const result = await TaskService.updateEstado(req.params.id, req.params.status)
    if(result.success) {
    res.status(200).send(result);
  } else {
    res.status(404).send(result);
  }
}

export async function updateActiveTask(req, res) {
  const result = await TaskService.updateActive(req.params.id, req.params.activa);
  if(result.success) {
    res.status(200).send(result);
  } else {
    res.status(404).send(result);
  }
}

export async function updateDescriptionTask(req, res) {
  const result = await TaskService.updateDesciption(req.params.id, req.body.description);
  if(result.success) {
    res.status(200).send(result);
  } else {
    res.status(404).send(result);
  }
}

export async function deleteTask(req, res) {
  const result = await TaskService.delete(req.params.id)
  if(result.success) {
    res.status(200).send({message: result.message});
  } else {
    res.status(404).send({message: result.message});
  }
}
