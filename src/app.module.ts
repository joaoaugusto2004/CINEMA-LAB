import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { PerfilModule } from './perfil/perfil.module';
import { EnderecoModule } from './endereco/endereco.module';
import { UsuarioModule } from './usuario/usuario.module';

@Module({
  imports: [PrismaModule, PerfilModule, EnderecoModule, UsuarioModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
