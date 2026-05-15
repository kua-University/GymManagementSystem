import { resolveClassCapacity } from '../patterns/classCapacityStrategy.js';

export class GymController {
  constructor(service) {
    this.service = service;
  }

  routes() {
    return {
      'GET /api/health': () => ({ status: 200, body: { ok: true, service: 'flexcore-api' } }),
      'GET /api/dashboard': () => ({ status: 200, body: this.service.getDashboard() }),
      'GET /api/members': () => ({ status: 200, body: this.service.listMembers() }),
      'POST /api/members': async (request) => ({ status: 201, body: this.service.createMember(await request.json()) }),
      'GET /api/classes': () => ({
        status: 200,
        body: this.service.listClasses().map((gymClass) => ({
          ...gymClass,
          capacityStatus: resolveClassCapacity(gymClass),
        })),
      }),
    };
  }
}
