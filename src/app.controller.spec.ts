import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

describe('AppController', () => {
  let controller: AppController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    controller = module.get<AppController>(AppController);
  });

  it('GET / → приветствие', () => {
    expect(controller.getHello()).toBe('LeetCode Clone API');
  });

  it('GET /health → status ok и timestamp', () => {
    const health = controller.getHealth();
    expect(health.status).toBe('ok');
    expect(typeof health.timestamp).toBe('string');
    expect(health.uptime).toBeGreaterThanOrEqual(0);
  });
});