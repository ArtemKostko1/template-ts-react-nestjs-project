import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './modules/_app/app.module';
import { ConfigService } from '@nestjs/config';
import cors, { CorsOptions } from 'cors';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  // Установка глобального префикса в url сервера
  const global_prefix = configService.get('global_prefix');
  app.setGlobalPrefix(global_prefix);

  // Опции cors
  const cors_origins = configService.get<string>('cors_origins')?.split(',');
  const corsOptions: CorsOptions = {
    origin: cors_origins, // Разрешить запросы от этого источника
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'], // Разрешить указанные HTTP-методы
    //allowedHeaders: ['Content-Type', 'Authorization'], // Разрешить указанные заголовки
  };
  app.use(cors(corsOptions));

  // Глальная настройка валидации входящих данных для всех HTTP-запросов
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Ставляет только поля, явно описанные в DTO; лишние свойства из JSON удаляются
      forbidNonWhitelisted: true, // Если в запросе есть поля, которых нет в DTO, возвращает 400 Bad Request вместо тихого удаления
      transform: true, // Приводит входящий JSON к экземпляру класса DTO и преобразует типы
    }),
  );

  // Настройка Swagger
  const swaggerConfig = new DocumentBuilder()
    .setTitle('Storage API')
    .setDescription(
      'REST API Хранилища. Для защищённых методов используйте Authorize → Bearer JWT.',
    )
    .setVersion('1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Вставьте accessToken из POST /api/auth/login',
      },
      'access-token',
    )
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api/swagger', app, document, {
    swaggerOptions: { persistAuthorization: true },
  });

  const port = configService.get('port');
  await app.listen(port);
}
bootstrap();
