import { SetMetadata } from '@nestjs/common';
import { RoleId } from '../constants/role.constants';

export const ROLES_KEY = 'roleIds';
export const Roles = (...roleIds: RoleId[]) => SetMetadata(ROLES_KEY, roleIds);
