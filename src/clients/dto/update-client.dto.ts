import { PartialType } from '@nestjs/mapped-types';
import { CreateClientDto } from './create-client.dto';
import { IsNumber } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateClientDto extends PartialType(CreateClientDto) {
  @Type(() => Number)
  @IsNumber()
  client_id: number;
}
