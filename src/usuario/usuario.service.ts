import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { ReadUsuarioDto } from './dto/read-usuario.dto';

@Injectable()
export class UsuarioService {
  constructor(private prisma: PrismaService) {}

  async create(createUsuarioDto: CreateUsuarioDto): Promise<ReadUsuarioDto> {
    const usuario = await this.prisma.usuario.create({
      data: createUsuarioDto,
      include: { perfil: true, endereco: true },
    });
    const { password, ...result } = usuario;
    return result as ReadUsuarioDto;
  }

  async findAll(): Promise<ReadUsuarioDto[]> {
    const usuarios = await this.prisma.usuario.findMany({
      include: { perfil: true, endereco: true },
    });
    return usuarios.map(({ password, ...u }) => u as ReadUsuarioDto);
  }

  async findOne(id: string): Promise<ReadUsuarioDto> {
    const usuario = await this.prisma.usuario.findUnique({
      where: { id },
      include: { perfil: true, endereco: true },
    });
    if (!usuario) throw new Error('Usuario não encontrado');
    const { password, ...result } = usuario;
    return result as ReadUsuarioDto;
  }

  async update(id: string, updateUsuarioDto: UpdateUsuarioDto): Promise<ReadUsuarioDto> {
    const usuario = await this.prisma.usuario.update({
      where: { id },
      data: updateUsuarioDto,
      include: { perfil: true, endereco: true },
    });
    const { password, ...result } = usuario;
    return result as ReadUsuarioDto;
  }

  async remove(id: string): Promise<void> {
    await this.prisma.usuario.delete({
      where: { id },
    });
  }
}
