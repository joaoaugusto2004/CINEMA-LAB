import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';

export class CreatePerfilDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string;
}
