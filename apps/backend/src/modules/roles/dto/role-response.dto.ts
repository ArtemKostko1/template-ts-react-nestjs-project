import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsString } from 'class-validator';

/** DTO роли для ответов API. */
export class RoleResponseDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  id!: number;

  @ApiProperty({ example: 'USER' })
  @IsString()
  @IsNotEmpty()
  code!: string;

  @ApiProperty({ example: 'Пользователь' })
  @IsString()
  @IsNotEmpty()
  name!: string;
}
