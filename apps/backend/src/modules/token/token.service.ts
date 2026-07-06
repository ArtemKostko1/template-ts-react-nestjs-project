import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { JwtPayload } from './types/jwt-payload.type';

@Injectable()
export class TokenService {
  constructor(private readonly jwtService: JwtService) {}

  /** Формирует payload access-токена из данных пользователя. */
  buildPayload(user: JwtPayload): JwtPayload {
    return {
      sub: user.sub,
      username: user.username,
      roleId: user.roleId,
    };
  }

  /** Подписывает payload и возвращает JWT access-токен. */
  async createAccessToken(user: JwtPayload): Promise<string> {
    const payload = this.buildPayload(user);
    return this.jwtService.signAsync(payload);
  }
}
