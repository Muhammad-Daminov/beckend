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
import { MeaningService } from './meaning.service';
import { CreateMeaningDto } from './dto/create-meaning.dto';
import { UpdateMeaningDto } from './dto/update-meaning.dto';
import { QueryMeaningDto } from './dto/query-meaning.dto';

@ApiTags('Meanings')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('meanings')
export class MeaningController {
  constructor(private readonly meaningService: MeaningService) {}

  @RequirePermission(PERMISSIONS.MEANINGS.CREATE)
  @Post()
  create(@Body() dto: CreateMeaningDto) {
    return this.meaningService.create(dto);
  }

  @Get()
  findAll(@Query() query: QueryMeaningDto) {
    return this.meaningService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.meaningService.findOne(id);
  }

  @RequirePermission(PERMISSIONS.MEANINGS.UPDATE)
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateMeaningDto) {
    return this.meaningService.update(id, dto);
  }

  @RequirePermission(PERMISSIONS.MEANINGS.DELETE)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.meaningService.remove(id);
  }
}
