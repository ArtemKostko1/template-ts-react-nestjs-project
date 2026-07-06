import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { TokenService } from '../token/token.service';
import { UsersService } from '../users/users.service';
import { AuthResponseDto } from './dto/auth-response.dto';
import { LoginDto } from './dto/login.dto';
import { UserResponseDto } from '../users/dto/user-response.dto';

/** Сервис авторизации. */
@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly tokenService: TokenService,
  ) {}

  async login(dto: LoginDto): Promise<AuthResponseDto> {
    const user = await this.usersService.findByUsernameForAuth(dto.username);

    if (!user || !user.status || user.deletedAt !== null) {
      throw new UnauthorizedException('Неверное имя пользователя или пароль');
    }

    const isPasswordValid = await bcrypt.compare(dto.password, user.passwordHash);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Неверное имя пользователя или пароль');
    }

    const accessToken = await this.tokenService.createAccessToken({
      sub: user.id,
      username: user.username,
      roleId: user.roleId,
    });

    return {
      accessToken,
      user: await this.getProfile(user.id),
    };
  }

  getProfile(userId: number): Promise<UserResponseDto> {
    return this.usersService.getProfileById(userId);
  }
}
