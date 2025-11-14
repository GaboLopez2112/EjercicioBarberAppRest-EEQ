import { Test, TestingModule } from '@nestjs/testing';
import { barberoService } from './barbero.service';

describe('barberoService', () => {
  let service: barberoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [barberoService],
    }).compile();

    service = module.get<barberoService>(barberoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
