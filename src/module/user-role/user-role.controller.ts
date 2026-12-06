import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '../../common/guard/jwt-auth.guard';
import { RolesGuard } from '../../common/guard/roles.guard';
import { PermissionGuard } from '../../common/guard/permission.guard';
import { RequirePermission } from '../../common/decorator/permission.decorator';
import { PERMISSIONS } from '../../common/helper/permissions';
import { ApiAuth } from '../../common/decorator/api-auth.decorator';
import { CurrentUser } from '../../common/decorator/current-user.decorator';
import type { IPayload } from '../../common/interface/IPayload.interface';
import { UserRoleService } from './user-role.service';
import { CreateUserRoleDto } from './dto/create-user-role.dto';
import { QueryUserRoleDto } from './dto/query-user-role.dto';

@ApiTags('User roles')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('user-roles')
export class UserRoleController {
  constructor(private readonly userRoleService: UserRoleService) {}

  @RequirePermission(PERMISSIONS.USER_ROLES.CREATE)
  @Post()
  create(@Body() dto: CreateUserRoleDto, @CurrentUser() currentUser: IPayload) {
    return this.userRoleService.create(dto, currentUser.roles);
  }

  @Get()
  findAll(@Query() query: QueryUserRoleDto) {
    return this.userRoleService.findAll(query);
  }

  @Get(':userId/:roleId')
  findOne(
    @Param('userId', ParseIntPipe) userId: number,
    @Param('roleId', ParseIntPipe) roleId: number,
  ) {
    return this.userRoleService.findOne(userId, roleId);
  }

  @RequirePermission(PERMISSIONS.USER_ROLES.DELETE)
  @Delete(':userId/:roleId')
  remove(
    @Param('userId', ParseIntPipe) userId: number,
    @Param('roleId', ParseIntPipe) roleId: number,
    @CurrentUser() currentUser: IPayload,
  ) {
    return this.userRoleService.remove(userId, roleId, currentUser.roles);
  }
}
