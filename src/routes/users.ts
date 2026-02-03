import { Hono } from "hono";
import {
  getAllUsers,
  getUserById,
  deleteUserById,
  updateUser,
  addUser,
} from "../../database/db";

const usersRouter = new Hono();

usersRouter.get("/", (c) => {
  return c.json(getAllUsers());
});

usersRouter.get("/:id", (c) => {
  let user = getUserById(Number(c.req.param("id")));
  if (user) {
    return c.json(user);
  } else {
    return c.json({ message: "User not found" }, 404);
  }
});

usersRouter.put("/:id", async (c) => {
  const userId = Number(c.req.param("id"));
  const existingUser = getUserById(userId);
  if (!existingUser) {
    return c.json({ message: "User not found" }, 404);
  }
  const { name } = await c.req.json();
  const updatedUser = { id: userId, name };
  updateUser(updatedUser);
  return c.json(updatedUser);
});

usersRouter.delete("/:id", (c) => {
  const userId = Number(c.req.param("id"));
  const existingUser = getUserById(userId);
  if (!existingUser) {
    return c.json({ message: "User not found" }, 404);
  }
  deleteUserById(userId);
  return c.json({ message: "User deleted successfully" });
});

usersRouter.post("/", async (c) => {
  const { name } = await c.req.json();
  addUser(name);
  return c.json({ message: "User added successfully" }, 201);
});

export default usersRouter;
