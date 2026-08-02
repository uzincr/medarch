import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { EncryptionService } from './common/utils/encryption.service';
import { PrescriptionModule } from './modules/prescription/prescription.module';
import { PharmacyModule } from './modules/pharmacy/pharmacy.module';
import { InnModule } from './modules/inn/inn.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), PrismaModule, AuthModule, PrescriptionModule, PharmacyModule, InnModule, AnalyticsModule],
  controllers: [AppController],
  providers: [AppService, EncryptionService],
})
export class AppModule {}
