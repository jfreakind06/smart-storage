import { IsArray, IsString, IsEnum, IsOptional, ArrayMinSize } from 'class-validator';

export class CreateBoxDto {
  @IsArray()
  @ArrayMinSize(1, { message: 'At least one item is required' })
  @IsString({ each: true })
  items: string[];
}

export class UpdateBoxStatusDto {
  @IsEnum(['pending', 'stored', 'in_transit', 'delivered'])
  status: 'pending' | 'stored' | 'in_transit' | 'delivered';
}