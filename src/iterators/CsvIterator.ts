import { readFileSync } from "fs";
import { UserData } from "../data/UserData";

export class CsvIterator implements Iterable<UserData> {
  private users: UserData[];

  constructor(filePath: string) {
    const content = readFileSync(filePath, "utf-8");
    const [, ...rows] = content.split("\n").filter((line) => line.trim() !== "");
    this.users = rows.map((row) => {
      const [id, name, email, phone] = row.split(",");
      return { id: parseInt(id, 10), name, email, phone };
    });
  }

  [Symbol.iterator](): Iterator<UserData> {
    let index = 0;
    const users = this.users;
    return {
      next(): IteratorResult<UserData> {
        if (index < users.length) {
          return { value: users[index++], done: false };
        }
        return { value: undefined as unknown as UserData, done: true };
      },
    };
  }
}
