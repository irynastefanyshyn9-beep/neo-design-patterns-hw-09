import { readFileSync } from "fs";
import { UserData } from "../data/UserData";

export class XmlIterator implements Iterable<UserData> {
  private users: UserData[];

  constructor(filePath: string) {
    const content = readFileSync(filePath, "utf-8");
    this.users = this.parse(content);
  }

  private parse(xml: string): UserData[] {
    const users: UserData[] = [];
    const pattern = /<user>([\s\S]*?)<\/user>/g;
    let match: RegExpExecArray | null;
    while ((match = pattern.exec(xml)) !== null) {
      const block = match[1];
      users.push({
        id: parseInt(this.extractTag(block, "id"), 10),
        name: this.extractTag(block, "name"),
        email: this.extractTag(block, "email"),
        phone: this.extractTag(block, "phone"),
      });
    }
    return users;
  }

  private extractTag(xml: string, tag: string): string {
    const match = new RegExp(`<${tag}>(.*?)<\\/${tag}>`).exec(xml);
    return match ? match[1] : "";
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
