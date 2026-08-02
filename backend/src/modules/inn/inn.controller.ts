import { Controller, Get, Query, Param, UseGuards } from '@nestjs/common';
import { InnService } from './inn.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('INN Directory')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('inn')
export class InnController {
  constructor(private readonly innService: InnService) {}

  @Get()
  @ApiOperation({ summary: 'Get all INNs or search by name' })
  findAll(@Query('search') search?: string) {
    return this.innService.findAll(search);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get INN details by ID' })
  findOne(@Param('id') id: string) {
    return this.innService.findOne(id);
  }
}
