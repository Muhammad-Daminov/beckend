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
import { AccessRoles } from '../../common/decorator/roles.decorator';
import { ApiAuth } from '../../common/decorator/api-auth.decorator';
import { CurrentUser } from '../../common/decorator/current-user.decorator';
import type { IPayload } from '../../common/interface/IPayload.interface';
import { Roles, SELF_ID } from '../../common/enum';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { QueryUserDto } from './dto/query-user.dto';

@ApiTags('Users')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @RequirePermission(PERMISSIONS.USERS.CREATE)
  @Post()
  create(@Body() dto: CreateUserDto, @CurrentUser() currentUser: IPayload) {
    return this.userService.create(dto, currentUser.roles);
  }

  @Get()
  findAll(@Query() query: QueryUserDto) {
    return this.userService.findAll(query);
  }

        @AccessRoles(Roles.SUPERADMIN, SELF_ID)
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.userService.findOne(id);
  }

  @RequirePermission(PERMISSIONS.USERS.UPDATE)
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateUserDto,
    @CurrentUser() currentUser: IPayload,
  ) {
    return this.userService.update(id, dto, currentUser.roles);
  }

  @RequirePermission(PERMISSIONS.USERS.DELETE)
  @Delete(':id')
  remove(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() currentUser: IPayload,
  ) {
    return this.userService.remove(id, currentUser);
  }
}
