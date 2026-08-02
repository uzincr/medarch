import { Test, TestingModule } from '@nestjs/testing';
import { InnController } from './inn.controller';

describe('InnController', () => {
  let controller: InnController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [InnController],
    }).compile();

    controller = module.get<InnController>(InnController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
