import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
async function bootstrap() {
const app = await NestFactory.create(AppModule);
app.useGlobalPipes(new ValidationPipe());
const config = new DocumentBuilder()
.setTitle('CINEMA LAB')
.setDescription('API de gerenciamento de CINEMA')
.setVersion('1.0')
.addTag('endereco')
.addTag('perfil')
.addTag('usuario')
.build();
const document = SwaggerModule.createDocument(app, config);
SwaggerModule.setup('api', app, document);
await app.listen(3000);
console.log('Aplicacao rodando em: http://localhost:3000');
console.log('Swagger disponivel em: http://localhost:3000/api');
}
bootstrap();