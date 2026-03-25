import { ApiProperty } from '@nestjs/swagger';
import { ReadPerfilDto } from '../../perfil/dto/read-perfil.dto';
import { ReadEnderecoDto } from '../../endereco/dto/read-endereco.dto';

export class ReadUsuarioDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  email: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  perfilId: string;

  @ApiProperty({ required: false })
  endereco?: ReadEnderecoDto;

  @ApiProperty()
  perfil: ReadPerfilDto;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}