import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import {
  activeUserWhere,
  userProfileFields,
  type UserProfilePayload,
} from '../../common/constants/user-select.constants';
import { PrismaService } from '../../prisma/prisma.service';
import { RolesService } from '../roles/roles.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UserResponseDto } from './dto/user-response.dto';

/** Сервис пользователей. */
@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly rolesService: RolesService,
  ) {}

  async findAll(): Promise<UserResponseDto[]> {
    const users = await this.prisma.user.findMany({
      where: activeUserWhere,
      select: userProfileFields,
      orderBy: { id: 'asc' },
    });
    return users.map((user) => this.mapToUserResponse(user));
  }

  async create(dto: CreateUserDto): Promise<UserResponseDto> {
    await this.rolesService.findByIdOrThrow(dto.roleId);

    const existing = await this.prisma.user.findUnique({
      where: { username: dto.username },
    });
    if (existing) {
      throw new ConflictException('Пользователь с таким username уже существует');
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);
    const user = await this.prisma.user.create({
      data: {
        username: dto.username,
        fullName: dto.fullName,
        passwordHash,
        roleId: dto.roleId,
        phoneNumber: dto.phoneNumber,
        status: dto.status ?? true,
      },
      select: userProfileFields,
    });
    return this.mapToUserResponse(user);
  }

  /** Профиль активного пользователя по id. */
  async getProfileById(userId: number): Promise<UserResponseDto> {
    const user = await this.findActiveUserById(userId);
    if (!user) {
      throw new UnauthorizedException('Пользователь не найден или отключен');
    }
    return this.mapToUserResponse(user);
  }

  /** Поиск пользователя по username для авторизации (с passwordHash). */
  async findByUsernameForAuth(username: string) {
    return this.prisma.user.findUnique({
      where: { username },
      include: { role: true },
    });
  }

  /** Активный пользователь с профилем по id. */
  private async findActiveUserById(userId: number): Promise<UserProfilePayload | null> {
    return this.prisma.user.findFirst({
      where: { id: userId, ...activeUserWhere, status: true },
      select: userProfileFields,
    });
  }

  /** Преобразует запись Prisma в DTO ответа API. */
  mapToUserResponse(user: UserProfilePayload): UserResponseDto {
    const { role, ...rest } = user;
    return { ...rest, role };
  }
}
