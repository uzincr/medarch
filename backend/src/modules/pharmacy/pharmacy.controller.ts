import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { PharmacyService } from './pharmacy.service';
import { DispenseDto } from './dto/dispense.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

@ApiTags('Pharmacy POS')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('pharmacy')
export class PharmacyController {
  constructor(private readonly pharmacyService: PharmacyService) {}

  @Post('dispense')
  @Roles('PHARMACIST')
  @ApiOperation({ summary: 'Dispense medicine based on QR/INN and record transaction' })
  dispense(
    @Body() dispenseDto: DispenseDto,
    @CurrentUser() user: any,
  ) {
    return this.pharmacyService.dispense(user.userId, dispenseDto);
  }
}
