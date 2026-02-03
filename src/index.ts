import { Hono } from "hono";
import usersRouter from "./routes/users";

const app = new Hono();

app.get("/", (c) => {
  return c.html("<h1>Home page</h1>");
});

app.get("/about", (c) => {
  return c.html("<h1>About page</h1>");
});

app.route("/users", usersRouter);

export default app;
