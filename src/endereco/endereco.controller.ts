import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { EnderecoService } from './endereco.service';
import { CreateEnderecoDto } from './dto/create-endereco.dto';
import { UpdateEnderecoDto } from './dto/update-endereco.dto';
import { ReadEnderecoDto } from './dto/read-endereco.dto';

@Controller('endereco')
export class EnderecoController {
  constructor(private readonly enderecoService: EnderecoService) {}

  @Post()
  create(@Body() createEnderecoDto: CreateEnderecoDto): Promise<ReadEnderecoDto> {
    return this.enderecoService.create(createEnderecoDto);
  }

  @Get()
  findAll(): Promise<ReadEnderecoDto[]> {
    return this.enderecoService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<ReadEnderecoDto> {
    return this.enderecoService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateEnderecoDto: UpdateEnderecoDto): Promise<ReadEnderecoDto> {
    return this.enderecoService.update(id, updateEnderecoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.enderecoService.remove(id);
  }
}
