import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { RoleResponseDto } from './dto/role-response.dto';

const roleSelect = { id: true, code: true, name: true } as const;

/** Сервис справочника ролей. */
@Injectable()
export class RolesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<RoleResponseDto[]> {
    return this.prisma.role.findMany({
      select: roleSelect,
      orderBy: { id: 'asc' },
    });
  }

  /** Возвращает роль или выбрасывает NotFoundException. */
  async findByIdOrThrow(id: number): Promise<RoleResponseDto> {
    const role = await this.prisma.role.findUnique({
      where: { id },
      select: roleSelect,
    });
    if (!role) {
      throw new NotFoundException(`Роль с id=${id} не найдена`);
    }
    return role;
  }
}
