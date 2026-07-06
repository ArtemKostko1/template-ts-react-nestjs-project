import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { templateData, type TemplateUser } from './template-data';

/** Сервис одноразовой инициализации БД шаблонными данными. */
@Injectable()
export class DatabaseInitService implements OnModuleInit {
  private readonly logger = new Logger(DatabaseInitService.name);

  constructor(private readonly prisma: PrismaService) {}

  async onModuleInit(): Promise<void> {
    const shouldSeed = await this.shouldSeedDatabase();
    if (!shouldSeed) {
      return;
    }

    await this.seedDatabase();
    this.logger.log('Template data seeded successfully.');
  }

  /** Определяет, нужно ли сидировать БД (только если ключевые таблицы пустые). */
  private async shouldSeedDatabase(): Promise<boolean> {
    const [rolesCount, usersCount] = await Promise.all([
      this.prisma.role.count(),
      this.prisma.user.count(),
    ]);

    const isEmpty = rolesCount === 0 && usersCount === 0;
    if (!isEmpty) {
      this.logger.log(`Skip template seed: roles=${rolesCount}, users=${usersCount}`);
    }
    return isEmpty;
  }

  /** Записывает шаблонные роли, департаменты и пользователей в пустую БД. */
  private async seedDatabase(): Promise<void> {
    await this.prisma.$transaction(async (tx) => {
      for (const role of templateData.roles) {
        await tx.role.create({ data: role });
      }

      const roleByCode = new Map(
        (await tx.role.findMany({ select: { id: true, code: true } })).map(
          (r) => [r.code, { id: r.id }] as const,
        ),
      );

      for (const user of templateData.users) {
        await this.createTemplateUser(tx, user, roleByCode);
      }
    });
  }

  /** Создаёт пользователя из шаблона, связывая роль и департамент. */
  private async createTemplateUser(
    tx: Prisma.TransactionClient,
    user: TemplateUser,
    roleByCode: Map<string, { id: number }>,
  ): Promise<void> {
    const role = roleByCode.get(user.roleCode);
    if (!role) {
      throw new Error(`Role not found in template seed: ${user.roleCode}`);
    }

    const passwordHash = await bcrypt.hash(user.password, 10);
    await tx.user.create({
      data: {
        username: user.username,
        fullName: user.fullName,
        passwordHash,
        roleId: role.id,
        phoneNumber: user.phoneNumber,
        status: true,
      },
    });
  }
}
