Homework 9 — Template Method + Iterator patterns.

Setup

bash
npm install

Running the export
bash
npx ts-node ./src/main.ts

Fetches users from `https://jsonplaceholder.typicode.com/users`, filters to `id/name/email/phone`, sorts by name, and writes three files:

- dist/users.csv
- dist/users.json
- dist/users.xml

Running the iterators
bash
npx ts-node ./src/main-iterate.ts


Reads each generated file and prints every user object via `for...of`.

Template Method pattern

DataExporter (in `src/exporters/DataExporter.ts`) owns the fixed algorithm in `export()`:

load → transform → beforeRender → render → afterRender → save


- load and transform are implemented once in the base class.
- render` and save are abstract — each subclass provides its own implementation.
- beforeRender / afterRender are hooks with empty default implementations; subclasses may override them.

`XmlExporter` overrides `afterRender()` to append a generation timestamp comment at the end of the XML.

Adding a new format

1. Create `src/exporters/YamlExporter.ts` (or any format).
2. `extends DataExporter`.
3. Implement `render(): string` — return the formatted string.
4. Implement `save(): void` — write `this.result` to the target file.
5. Optionally override `beforeRender()` / `afterRender()`.

Iterator pattern

Each iterator class in `src/iterators/` implements `Iterable<UserData>` with a `[Symbol.iterator]()` method, making it compatible with `for...of`.

| Class | File read | Parsing |
|---|---|---|
| `CsvIterator` | `users.csv` | splits lines, then splits by comma |
| `JsonIterator` | `users.json` | `JSON.parse` |
| `XmlIterator` | `users.xml` | regex extraction of `<user>` blocks |

No format-switching logic exists inside the iterators — each class handles exactly one format.
