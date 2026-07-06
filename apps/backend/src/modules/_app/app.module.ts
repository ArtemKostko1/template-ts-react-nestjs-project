import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import configuration from '../../common/configuration/configuration';
import { PrismaModule } from '../../prisma/prisma.module';
import { AuthModule } from '../auth/auth.module';
import { RolesModule } from '../roles/roles.module';
import { UsersModule } from '../users/users.module';
import { DatabaseInitModule } from '../../utils/database-init/database-init.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
    }),
    PrismaModule,
    DatabaseInitModule,
    AuthModule,
    UsersModule,
    RolesModule,
  ],
  controllers: [],
})
export class AppModule {}
