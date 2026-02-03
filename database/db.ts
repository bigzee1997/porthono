import { Database } from "bun:sqlite";

export interface User {
  id: number;
  name: string;
}

const db = new Database("mydb.sqlite");
db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL
  );
`);

const insertUserQuery = db.prepare("INSERT INTO users (name) VALUES (?)");
const getAllUsersQuery = db.prepare("SELECT * FROM users");
const getUserByIdQuery = db.prepare("SELECT * FROM users WHERE id = ?");
const deleteUserByIdQuery = db.prepare("DELETE FROM users WHERE id = ?");
const updateUserNameQuery = db.prepare(
  "UPDATE users SET name = ? WHERE id = ?",
);

export function addUser(name: string): void {
  insertUserQuery.run(name);
}

export function deleteUserById(id: number): void {
  deleteUserByIdQuery.run(id);
}

export function getAllUsers(): User[] {
  return [...getAllUsersQuery.all()] as User[];
}

export function getUserById(id: number): User | null {
  const result = getUserByIdQuery.get(id);
  return result ? (result as User) : null;
}
export function updateUser(user: User): void {
  updateUserNameQuery.run(user.name, user.id);
}
