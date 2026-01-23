const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../src/app');

let mongoServer;

beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    await mongoose.connect(uri);
});

afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
});

describe('HR-VCS API', () => {
    let projectId;
    let projectLocalId;

    test('Create Project', async () => {
        const res = await request(app)
            .post('/api/projects')
            .send({
                name: 'Test Project',
                description: 'A test project for VCS'
            });

        expect(res.statusCode).toBe(201);
        expect(res.body.name).toBe('Test Project');
        projectId = res.body._id;
    });

    test('Create Initial Version', async () => {
        const res = await request(app)
            .post(`/api/projects/${projectId}/versions`)
            .send({
                data: { title: 'Hello World', tags: ['vcs'] },
                author: 'Tester'
            });

        expect(res.statusCode).toBe(201);
        expect(res.body.versionNumber).toBe(1);
        expect(res.body.summary).toMatch(/Initial version/i);
    });

    test('Create Second Version (Modified)', async () => {
        const res = await request(app)
            .post(`/api/projects/${projectId}/versions`)
            .send({
                data: { title: 'Hello Universe', tags: ['vcs', 'cool'] },
                author: 'Tester'
            });

        expect(res.statusCode).toBe(201);
        expect(res.body.versionNumber).toBe(2);
        // Expect summary to mention modified title and added item to array?
        // Summary logic: Modified 1 field(s) (title). Updated 1 list(s).
        expect(res.body.summary).toContain('Modified 1 field(s)');
        expect(res.body.summary).toContain('Updated 1 list(s)');
    });

    test('Get Version History', async () => {
        const res = await request(app)
            .get(`/api/projects/${projectId}/history`);

        expect(res.statusCode).toBe(200);
        expect(res.body.length).toBe(2);
        expect(res.body[0].versionNumber).toBe(2); // Sorted desc
    });
});
