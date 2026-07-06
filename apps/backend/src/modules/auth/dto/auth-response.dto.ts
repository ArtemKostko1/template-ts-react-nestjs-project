import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';
import { UserResponseDto } from '../../users/dto/user-response.dto';

/** Ответ авторизации с токеном и профилем пользователя. */
export class AuthResponseDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  accessToken!: string;

  @ApiProperty({ type: UserResponseDto })
  user!: UserResponseDto;
}
