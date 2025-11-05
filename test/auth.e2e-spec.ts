import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, HttpStatus } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';

describe('Authentication System', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('handles a signup request', () => {
    const email = `asdlsdf${Math.random()}kq4321@akl.com`;

    return request(app.getHttpServer())
      .post('/users/signup')
      .send({ email, password: 'alssdf!123_Akdfjl' })
      .expect(HttpStatus.CREATED)
      .then((res) => {
        const { id, email } = res.body;
        expect(id).toBeDefined();
        expect(email).toEqual(email);
      });
  });

  it('signup as a new user then get the currently logged in user', async () => {
    const email = `assdfa${Math.random()}sddf@asdf.com`;

    await request(app.getHttpServer())
      .post('/users/signup')
      .send({ email, password: 'alssdf!124_Ak' })
      .expect(HttpStatus.CREATED);

    const res = await request(app.getHttpServer())
      .post('/users/signin')
      .send({ email, password: 'alssdf!124_Ak' })
      .expect(HttpStatus.CREATED);

    const cookie = res.get('Set-Cookie');

    const { body } = await request(app.getHttpServer())
      .get('/users/whoami')
      .set('Cookie', cookie!)
      .expect(200);

    expect(body.email).toEqual(email);
  });
});
