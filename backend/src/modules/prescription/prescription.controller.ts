import { Controller, Post, Body, Get, Param, UseGuards } from '@nestjs/common';
import { PrescriptionService } from './prescription.service';
import { CreatePrescriptionDto } from './dto/create-prescription.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

@ApiTags('E-Prescription')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('prescription')
export class PrescriptionController {
  constructor(private readonly prescriptionService: PrescriptionService) {}

  @Post()
  @Roles('DOCTOR')
  @ApiOperation({ summary: 'Create a new prescription (Doctor only)' })
  create(
    @Body() createPrescriptionDto: CreatePrescriptionDto,
    @CurrentUser() user: any,
  ) {
    return this.prescriptionService.create(user.userId, createPrescriptionDto);
  }

  @Get('qr/:hash')
  @Roles('PHARMACIST', 'DOCTOR', 'PATIENT')
  @ApiOperation({ summary: 'Scan QR Code to get prescription details' })
  findByQr(@Param('hash') hash: string) {
    return this.prescriptionService.findByQrHash(hash);
  }
}
