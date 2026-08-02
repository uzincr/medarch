import { Module } from '@nestjs/common';
import { InnService } from './inn.service';
import { InnController } from './inn.controller';
import { PrismaModule } from '../../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [InnService],
  controllers: [InnController]
})
export class InnModule {}
