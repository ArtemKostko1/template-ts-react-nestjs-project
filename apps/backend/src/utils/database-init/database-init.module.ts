import { Module } from '@nestjs/common';
import { DatabaseInitService } from './database-init.service';

/** Модуль инициализации базы начальными данными. */
@Module({
  providers: [DatabaseInitService],
})
export class DatabaseInitModule {}
