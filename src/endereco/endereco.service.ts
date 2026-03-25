import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEnderecoDto } from './dto/create-endereco.dto';
import { UpdateEnderecoDto } from './dto/update-endereco.dto';
import { ReadEnderecoDto } from './dto/read-endereco.dto';

@Injectable()
export class EnderecoService {
  constructor(private prisma: PrismaService) {}

  async create(createEnderecoDto: CreateEnderecoDto): Promise<ReadEnderecoDto> {
    return this.prisma.endereco.create({ data: createEnderecoDto });
  }

  async findAll(): Promise<ReadEnderecoDto[]> {
    return this.prisma.endereco.findMany();
  }

  async findOne(id: string): Promise<ReadEnderecoDto> {
    const endereco = await this.prisma.endereco.findUnique({ where: { id } });
    if (!endereco) throw new Error('Endereco não encontrado');
    return endereco;
  }

  async update(id: string, updateEnderecoDto: UpdateEnderecoDto): Promise<ReadEnderecoDto> {
    return this.prisma.endereco.update({ where: { id }, data: updateEnderecoDto });
  }

  async remove(id: string): Promise<void> {
    await this.prisma.endereco.delete({ where: { id } });
  }
}
