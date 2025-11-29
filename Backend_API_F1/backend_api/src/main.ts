import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Configurar Swagger
  const config = new DocumentBuilder()
    .setTitle('F1 Management Platform API')
    .setDescription('API para gestión de datos de Fórmula 1')
    .setVersion('1.0')
    .addTag('f1')
    .build();
  
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  // Configuración adicional
  app.enableCors();
  
  const port = process.env.PORT || 3000;
  await app.listen(port);
  
  console.log('🚀 ========================================');
  console.log('🚀 F1 API Backend iniciado correctamente!');
  console.log(`🚀 API: http://localhost:${port}`);
  console.log(`🚀 Documentación: http://localhost:${port}/api`);
  console.log('🚀 ========================================');
}
bootstrap();