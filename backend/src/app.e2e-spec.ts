/* eslint-disable */
import { describe, it, beforeAll, afterAll, expect } from 'vitest';
import { Test } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './app.module';

describe('App E2E', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /health', async () => {
    await request(app.getHttpServer()).get('/health').expect(200).expect(res => {
      expect(res.body).toEqual({ ok: true });
    });
  });

  it('Favorites lifecycle', async () => {
    const movie = { imdbID: 'tt999', Title: 'X', Year: '2024', Poster: 'N/A' };
    await request(app.getHttpServer()).post('/favorites').send(movie).expect(201);
    const list = await request(app.getHttpServer()).get('/favorites').expect(200);
    expect(list.body.favorites).toHaveLength(1);
    await request(app.getHttpServer()).delete('/favorites/tt999').expect(200);
  });
});
