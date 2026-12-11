import 'dotenv/config';
import { join } from 'node:path';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import cookieParser from 'cookie-parser';
import express from 'express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { env } from './core/config';
import { PrismaExceptionFilter } from './common/filter/prisma-exception.filter';
import { PrismaService } from './core/config/database/prisma.service';

export class App {

    static async Main() {
        const app = await NestFactory.create(AppModule);
        const port = env.PORT;
        const url = '/api/v1'


        app.useGlobalPipes(
            new ValidationPipe({
                transform: true,
                whitelist: true,
                forbidNonWhitelisted: true,
            }),
        );

        app.useGlobalFilters(new PrismaExceptionFilter());

        app.use(cookieParser());
        app.use(express.static(join(process.cwd(), 'frontend', 'public')));

        app.setGlobalPrefix(url)

        const config = new DocumentBuilder()
            .setTitle('6 oy exam')
            .setVersion('1.0')
            .addBearerAuth(
                { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
                'access-token',
            )
            .build();
        const documentFactory = () => SwaggerModule.createDocument(app, config);
        SwaggerModule.setup('docs', app, documentFactory);

        const prisma = app.get(PrismaService);

        await app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
            console.log(prisma.isDatabaseConnected ? 'Database is connected' : 'Database is disconnected');
            console.log(`Swagger docs: http://localhost:${port}/docs`);
        });
    }
}
