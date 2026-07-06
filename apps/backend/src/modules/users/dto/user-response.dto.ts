import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsEmail, IsInt, IsNotEmpty, IsString } from 'class-validator';
import { RoleResponseDto } from '../../roles/dto/role-response.dto';

/** DTO пользователя для списка и профиля. */
export class UserResponseDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  id!: number;

  @ApiProperty({ example: 'user' })
  @IsEmail()
  @IsNotEmpty()
  username!: string;

  @ApiProperty({ example: 'Иванов Иван Иванович' })
  @IsString()
  @IsNotEmpty()
  fullName!: string;

  @ApiProperty({ example: '0000' })
  @IsString()
  @IsNotEmpty()
  phoneNumber!: string;

  @ApiProperty({ example: true })
  @IsBoolean()
  status!: boolean;

  @ApiProperty({ type: RoleResponseDto })
  role!: RoleResponseDto;
}
