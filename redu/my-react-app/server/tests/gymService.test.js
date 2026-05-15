import assert from 'node:assert/strict';
import { classes, members } from '../data/seed.js';
import { InMemoryRepository } from '../repositories/inMemoryRepository.js';
import { GymService } from '../services/gymService.js';

function makeService() {
  return new GymService(new InMemoryRepository(members), new InMemoryRepository(classes));
}

function runTest(name, callback) {
  callback();
  console.log(`ok - ${name}`);
}

runTest('dashboard summarizes seeded gym data', () => {
  const dashboard = makeService().getDashboard();

  assert.equal(dashboard.metrics[0].label, 'Active members');
  assert.equal(dashboard.metrics[0].value, '3');
  assert.equal(dashboard.attendance[0].pct, 80);
});

runTest('createMember validates and stores a new member', () => {
  const service = makeService();
  const created = service.createMember({ name: 'Mina James' });

  assert.equal(created.id, 7);
  assert.equal(created.initials, 'MJ');
  assert.equal(service.listMembers().length, 7);
});
