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
import { PronunciationService } from './pronunciation.service';
import { CreatePronunciationDto } from './dto/create-pronunciation.dto';
import { UpdatePronunciationDto } from './dto/update-pronunciation.dto';
import { QueryPronunciationDto } from './dto/query-pronunciation.dto';

@ApiTags('Pronunciations')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('pronunciations')
export class PronunciationController {
  constructor(private readonly pronunciationService: PronunciationService) {}

  @RequirePermission(PERMISSIONS.PRONUNCIATIONS.CREATE)
  @Post()
  create(@Body() dto: CreatePronunciationDto) {
    return this.pronunciationService.create(dto);
  }

  @Get()
  findAll(@Query() query: QueryPronunciationDto) {
    return this.pronunciationService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.pronunciationService.findOne(id);
  }

  @RequirePermission(PERMISSIONS.PRONUNCIATIONS.UPDATE)
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePronunciationDto) {
    return this.pronunciationService.update(id, dto);
  }

  @RequirePermission(PERMISSIONS.PRONUNCIATIONS.DELETE)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.pronunciationService.remove(id);
  }
}
