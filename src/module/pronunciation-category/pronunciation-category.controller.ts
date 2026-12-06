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
import { PronunciationCategoryService } from './pronunciation-category.service';
import { CreatePronunciationCategoryDto } from './dto/create-pronunciation-category.dto';
import { UpdatePronunciationCategoryDto } from './dto/update-pronunciation-category.dto';
import { QueryPronunciationCategoryDto } from './dto/query-pronunciation-category.dto';

@ApiTags('Pronunciation categories')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('pronunciation-categories')
export class PronunciationCategoryController {
  constructor(private readonly pronunciationCategoryService: PronunciationCategoryService) {}

  @RequirePermission(PERMISSIONS.PRONUNCIATION_CATEGORIES.CREATE)
  @Post()
  create(@Body() dto: CreatePronunciationCategoryDto) {
    return this.pronunciationCategoryService.create(dto);
  }

  @Get()
  findAll(@Query() query: QueryPronunciationCategoryDto) {
    return this.pronunciationCategoryService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.pronunciationCategoryService.findOne(id);
  }

  @RequirePermission(PERMISSIONS.PRONUNCIATION_CATEGORIES.UPDATE)
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePronunciationCategoryDto) {
    return this.pronunciationCategoryService.update(id, dto);
  }

  @RequirePermission(PERMISSIONS.PRONUNCIATION_CATEGORIES.DELETE)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.pronunciationCategoryService.remove(id);
  }
}
