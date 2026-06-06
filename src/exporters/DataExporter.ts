import { UserData } from "../data/UserData";

export abstract class DataExporter {
  protected data: UserData[] = [];
  protected result: string = "";

  public async export(): Promise<void> {
    await this.load();
    this.transform();
    this.beforeRender();
    this.result = this.render();
    this.afterRender();
    this.save();
  }

  protected async load(): Promise<void> {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const raw = await response.json() as Record<string, unknown>[];
    this.data = raw.map((u) => ({
      id: u["id"] as number,
      name: u["name"] as string,
      email: u["email"] as string,
      phone: u["phone"] as string,
    }));
  }

  protected transform(): void {
    this.data = this.data
      .map(({ id, name, email, phone }) => ({ id, name, email, phone }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  protected beforeRender(): void {}

  protected afterRender(): void {}

  protected abstract render(): string;
  protected abstract save(): void;
}