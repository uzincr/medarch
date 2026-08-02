import { IsString, IsNotEmpty, IsNumber, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class DispenseDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  prescriptionItemId: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  pharmacyId: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  commercialBrandName: string;

  @ApiProperty()
  @IsNumber()
  @Min(1)
  quantity: number;

  @ApiProperty()
  @IsNumber()
  @Min(0)
  totalPrice: number;
}
