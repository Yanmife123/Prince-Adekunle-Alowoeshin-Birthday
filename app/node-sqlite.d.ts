declare module "node:sqlite" {
  type Value = string | number | null;

  export class DatabaseSync {
    constructor(path: string);
    exec(sql: string): void;
    prepare(sql: string): {
      get(...parameters: Value[]): Record<string, Value> | undefined;
      run(...parameters: Value[]): unknown;
    };
    close(): void;
  }
}
