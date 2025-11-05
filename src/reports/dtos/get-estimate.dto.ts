import {
  IsString,
  IsNumber,
  Min,
  Max,
  IsLongitude,
  IsLatitude,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { toFloat } from 'src/transformers/to-float.transformer';
import { toInt } from 'src/transformers/to-int.transformer';

export class GetEstimateDto {
  @IsString()
  make: string;

  @IsString()
  model: string;

  @Transform(toInt)
  @IsNumber()
  @Min(1930)
  @Max(2050)
  year: number;

  @Transform(toInt)
  @IsNumber()
  @Min(0)
  @Max(1000000)
  mileage: number;

  @Transform(toFloat)
  @IsLongitude()
  lng: number;

  @Transform(toFloat)
  @IsLatitude()
  lat: number;
}
