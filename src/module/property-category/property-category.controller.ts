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
import { PropertyCategoryService } from './property-category.service';
import { CreatePropertyCategoryDto } from './dto/create-property-category.dto';
import { UpdatePropertyCategoryDto } from './dto/update-property-category.dto';
import { QueryPropertyCategoryDto } from './dto/query-property-category.dto';

@ApiTags('Property categories')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('property-categories')
export class PropertyCategoryController {
  constructor(private readonly propertyCategoryService: PropertyCategoryService) {}

  @RequirePermission(PERMISSIONS.PROPERTY_CATEGORIES.CREATE)
  @Post()
  create(@Body() dto: CreatePropertyCategoryDto) {
    return this.propertyCategoryService.create(dto);
  }

  @Get()
  findAll(@Query() query: QueryPropertyCategoryDto) {
    return this.propertyCategoryService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.propertyCategoryService.findOne(id);
  }

  @RequirePermission(PERMISSIONS.PROPERTY_CATEGORIES.UPDATE)
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePropertyCategoryDto) {
    return this.propertyCategoryService.update(id, dto);
  }

  @RequirePermission(PERMISSIONS.PROPERTY_CATEGORIES.DELETE)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.propertyCategoryService.remove(id);
  }
}
