import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePerfilDto } from './dto/create-perfil.dto';
import { UpdatePerfilDto } from './dto/update-perfil.dto';
import { ReadPerfilDto } from './dto/read-perfil.dto';

@Injectable()
export class PerfilService {
  constructor(private prisma: PrismaService) {}

  async create(createPerfilDto: CreatePerfilDto): Promise<ReadPerfilDto> {
    return this.prisma.perfil.create({ data: createPerfilDto });
  }

  async findAll(): Promise<ReadPerfilDto[]> {
    return this.prisma.perfil.findMany();
  }

  async findOne(id: string): Promise<ReadPerfilDto> {
    const perfil = await this.prisma.perfil.findUnique({ where: { id } });
    if (!perfil) throw new Error('Perfil não encontrado');
    return perfil;
  }

  async update(id: string, updatePerfilDto: UpdatePerfilDto): Promise<ReadPerfilDto> {
    return this.prisma.perfil.update({ where: { id }, data: updatePerfilDto });
  }

  async remove(id: string): Promise<void> {
    await this.prisma.perfil.delete({ where: { id } });
  }
}
