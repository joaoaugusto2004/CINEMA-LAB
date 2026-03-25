import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PerfilService } from './perfil.service';
import { CreatePerfilDto } from './dto/create-perfil.dto';
import { UpdatePerfilDto } from './dto/update-perfil.dto';
import { ReadPerfilDto } from './dto/read-perfil.dto';

@Controller('perfil')
export class PerfilController {
  constructor(private readonly perfilService: PerfilService) {}

  @Post()
  create(@Body() createPerfilDto: CreatePerfilDto): Promise<ReadPerfilDto> {
    return this.perfilService.create(createPerfilDto);
  }

  @Get()
  findAll(): Promise<ReadPerfilDto[]> {
    return this.perfilService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<ReadPerfilDto> {
    return this.perfilService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePerfilDto: UpdatePerfilDto): Promise<ReadPerfilDto> {
    return this.perfilService.update(id, updatePerfilDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.perfilService.remove(id);
  }
}
