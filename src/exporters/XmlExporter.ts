import { DataExporter } from "./DataExporter";
import { writeFileSync, existsSync, mkdirSync } from "fs";
import { dirname } from "path";

const OUTPUT_PATH = "./dist/users.xml";

export class XmlExporter extends DataExporter {
  protected render(): string {
    const users = this.data
      .map(
        ({ id, name, email, phone }) =>
          `  <user>\n    <id>${id}</id>\n    <name>${name}</name>\n    <email>${email}</email>\n    <phone>${phone}</phone>\n  </user>`
      )
      .join("\n");
    return `<?xml version="1.0" encoding="UTF-8"?>\n<users>\n${users}\n</users>`;
  }

  protected afterRender(): void {
    this.result += `\n<!-- Експорт згенеровано: ${new Date().toISOString()} -->`;
  }

  protected save(): void {
    const dir = dirname(OUTPUT_PATH);
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
    writeFileSync(OUTPUT_PATH, this.result, "utf-8");
    console.log(`XML saved to ${OUTPUT_PATH}`);
  }
}
