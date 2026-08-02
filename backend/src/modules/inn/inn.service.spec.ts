import { Test, TestingModule } from '@nestjs/testing';
import { InnService } from './inn.service';

describe('InnService', () => {
  let service: InnService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [InnService],
    }).compile();

    service = module.get<InnService>(InnService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
