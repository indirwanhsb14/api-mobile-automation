import { expect } from 'chai';
import { ReqresClient } from '../clients/reqresClient';
import {
  emptyUserPayload,
  invalidUserPayload,
  validCreateUserPayload,
  validUpdateUserPayload,
} from '../data/userData';

describe('ReqRes Master Data Users API E2E Tests', () => {
  const reqresClient = new ReqresClient();

  describe('Positive Scenarios', () => {
    it('should create a new user successfully (POST /users)', async () => {
      const response = await reqresClient.createUser(validCreateUserPayload);

      // Verify HTTP response status
      expect(response.status).to.equal(201);
      
      // Verify headers
      expect(response.headers['content-type']).to.include('application/json');

      // Verify response body
      expect(response.data).to.be.an('object');
      expect(response.data).to.have.property('name', validCreateUserPayload.name);
      expect(response.data).to.have.property('job', validCreateUserPayload.job);
      expect(response.data).to.have.property('id');
      expect(response.data).to.have.property('createdAt');

      // Data type assertions
      expect(response.data.id).to.be.a('string');
      expect(response.data.createdAt).to.be.a('string');
      
      // Date format assertion (ISO-8601 string)
      expect(Date.parse(response.data.createdAt)).to.not.be.NaN;
    });

    it('should get all users on page 2 successfully (GET /users?page=2)', async () => {
      const response = await reqresClient.getUsersByPage(2);

      // Verify HTTP response status
      expect(response.status).to.equal(200);

      // Verify headers
      expect(response.headers['content-type']).to.include('application/json');

      // Verify pagination data structure
      expect(response.data).to.have.property('page', 2);
      expect(response.data).to.have.property('per_page').that.is.a('number');
      expect(response.data).to.have.property('total').that.is.a('number');
      expect(response.data).to.have.property('total_pages').that.is.a('number');
      expect(response.data).to.have.property('data').that.is.an('array');
      expect(response.data).to.have.property('support').that.is.an('object');

      // Assert page elements
      const usersList = response.data.data;
      expect(usersList.length).to.be.greaterThan(0);

      // Verify user model fields in the list
      usersList.forEach((user: any) => {
        expect(user).to.have.property('id').that.is.a('number');
        expect(user).to.have.property('email').that.is.a('string');
        expect(user).to.have.property('first_name').that.is.a('string');
        expect(user).to.have.property('last_name').that.is.a('string');
        expect(user).to.have.property('avatar').that.is.a('string');

        // Business rules check
        expect(user.email).to.include('@');
        expect(user.avatar).to.match(/^https?:\/\//);
      });
    });

    it('should update user successfully (PUT /users/2)', async () => {
      const response = await reqresClient.updateUser(2, validUpdateUserPayload);

      // Verify HTTP response status
      expect(response.status).to.equal(200);

      // Verify headers
      expect(response.headers['content-type']).to.include('application/json');

      // Verify updated values
      expect(response.data).to.have.property('name', validUpdateUserPayload.name);
      expect(response.data).to.have.property('job', validUpdateUserPayload.job);
      expect(response.data).to.have.property('updatedAt').that.is.a('string');
      expect(Date.parse(response.data.updatedAt)).to.not.be.NaN;
    });

    it('should get single user detail successfully (GET /users/2)', async () => {
      const response = await reqresClient.getUserById(2);

      // Verify HTTP response status
      expect(response.status).to.equal(200);

      // Verify headers
      expect(response.headers['content-type']).to.include('application/json');

      // Verify details
      expect(response.data).to.have.property('data').that.is.an('object');
      expect(response.data).to.have.property('support').that.is.an('object');

      const user = response.data.data;
      expect(user).to.have.property('id', 2);
      expect(user).to.have.property('email').that.is.a('string');
      expect(user).to.have.property('first_name').that.is.a('string');
      expect(user).to.have.property('last_name').that.is.a('string');
      expect(user).to.have.property('avatar').that.is.a('string');

      expect(user.email).to.include('@');
      expect(user.avatar).to.match(/^https?:\/\//);
    });

    it('should delete user successfully (DELETE /users/2)', async () => {
      const response = await reqresClient.deleteUser(2);

      // Verify HTTP response status for deleted resource is 204 No Content
      expect(response.status).to.equal(204);

      // ReqRes returns no body (empty string or undefined) for 204 response
      expect(response.data).to.be.oneOf(['', undefined]);
    });
  });

  describe('Negative Scenarios', () => {
    it('should handle create user with empty payload (POST /users)', async () => {
      const response = await reqresClient.createUser(emptyUserPayload);

      // ReqRes.in does not reject empty payloads with 4xx because it acts as a dynamic mock.
      // We document this actual API behavior with assertions.
      expect(response.status).to.equal(201);
      expect(response.data).to.have.property('id').that.is.a('string');
      expect(response.data).to.have.property('createdAt').that.is.a('string');
      expect(response.data).to.not.have.property('name');
      expect(response.data).to.not.have.property('job');
    });

    it('should handle create user with invalid empty fields (POST /users)', async () => {
      const response = await reqresClient.createUser(invalidUserPayload);

      // Assert that mock API accepts empty values but preserves the shape.
      expect(response.status).to.equal(201);
      expect(response.data).to.have.property('name', '');
      expect(response.data).to.have.property('job', '');
      expect(response.data).to.have.property('id').that.is.a('string');
    });

    it('should return empty data array for non-existing page (GET /users?page=999)', async () => {
      const response = await reqresClient.getUsersByPage(999);

      expect(response.status).to.equal(200);
      expect(response.data).to.have.property('page', 999);
      expect(response.data).to.have.property('data').that.is.an('array').with.lengthOf(0);
    });

    it('should handle update user with empty payload (PUT /users/2)', async () => {
      const response = await reqresClient.updateUser(2, emptyUserPayload);

      expect(response.status).to.equal(200);
      expect(response.data).to.have.property('updatedAt').that.is.a('string');
      expect(response.data).to.not.have.property('name');
      expect(response.data).to.not.have.property('job');
    });

    it('should return 404 when getting non-existing user detail (GET /users/999)', async () => {
      const response = await reqresClient.getUserById(999);

      // Verify HTTP response status is 404 Not Found
      expect(response.status).to.equal(404);
      // ReqRes returns empty object for user not found
      expect(response.data).to.deep.equal({});
    });

    it('should handle delete non-existing user (DELETE /users/999)', async () => {
      const response = await reqresClient.deleteUser(999);

      // Since DELETE operations are idempotent, we expect 204 No Content
      expect(response.status).to.equal(204);
      expect(response.data).to.be.oneOf(['', undefined]);
    });
  });
});
