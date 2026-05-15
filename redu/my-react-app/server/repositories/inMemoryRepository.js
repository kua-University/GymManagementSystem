export class InMemoryRepository {
  constructor(initialRows = []) {
    this.rows = initialRows.map((row) => ({ ...row }));
  }

  findAll() {
    return this.rows.map((row) => ({ ...row }));
  }

  findById(id) {
    return this.rows.find((row) => row.id === Number(id)) ?? null;
  }

  create(payload) {
    const nextId = this.rows.reduce((max, row) => Math.max(max, row.id), 0) + 1;
    const row = { id: nextId, ...payload };
    this.rows.push(row);
    return { ...row };
  }
}
