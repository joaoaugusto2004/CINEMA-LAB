import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { EnderecoService } from './endereco.service';
import { EnderecoController } from './endereco.controller';

@Module({
  imports: [PrismaModule],
  controllers: [EnderecoController],
  providers: [EnderecoService],
})
export class EnderecoModule {}
