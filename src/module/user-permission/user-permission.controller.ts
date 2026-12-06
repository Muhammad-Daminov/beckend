import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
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
import { UserPermissionService } from './user-permission.service';
import { CreateUserPermissionDto } from './dto/create-user-permission.dto';
import { UpdateUserPermissionDto } from './dto/update-user-permission.dto';
import { QueryUserPermissionDto } from './dto/query-user-permission.dto';

@ApiTags('User permissions')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('user-permissions')
export class UserPermissionController {
  constructor(private readonly userPermissionService: UserPermissionService) {}

  @RequirePermission(PERMISSIONS.USER_PERMISSIONS.CREATE)
  @Post()
  create(@Body() dto: CreateUserPermissionDto) {
    return this.userPermissionService.create(dto);
  }

  @Get()
  findAll(@Query() query: QueryUserPermissionDto) {
    return this.userPermissionService.findAll(query);
  }

  @Get(':userId/:permissionId')
  findOne(
    @Param('userId', ParseIntPipe) userId: number,
    @Param('permissionId', ParseIntPipe) permissionId: number,
  ) {
    return this.userPermissionService.findOne(userId, permissionId);
  }

  @RequirePermission(PERMISSIONS.USER_PERMISSIONS.UPDATE)
  @Patch(':userId/:permissionId')
  update(
    @Param('userId', ParseIntPipe) userId: number,
    @Param('permissionId', ParseIntPipe) permissionId: number,
    @Body() dto: UpdateUserPermissionDto,
  ) {
    return this.userPermissionService.update(userId, permissionId, dto);
  }

  @RequirePermission(PERMISSIONS.USER_PERMISSIONS.DELETE)
  @Delete(':userId/:permissionId')
  remove(
    @Param('userId', ParseIntPipe) userId: number,
    @Param('permissionId', ParseIntPipe) permissionId: number,
  ) {
    return this.userPermissionService.remove(userId, permissionId);
  }
}
