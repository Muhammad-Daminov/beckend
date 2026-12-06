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
import { MeaningPropertyService } from './meaning-property.service';
import { CreateMeaningPropertyDto } from './dto/create-meaning-property.dto';
import { QueryMeaningPropertyDto } from './dto/query-meaning-property.dto';

@ApiTags('Meaning properties')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('meaning-properties')
export class MeaningPropertyController {
  constructor(private readonly meaningPropertyService: MeaningPropertyService) {}

  @RequirePermission(PERMISSIONS.MEANING_PROPERTIES.CREATE)
  @Post()
  create(@Body() dto: CreateMeaningPropertyDto) {
    return this.meaningPropertyService.create(dto);
  }

  @Get()
  findAll(@Query() query: QueryMeaningPropertyDto) {
    return this.meaningPropertyService.findAll(query);
  }

  @Get(':meaningId/:propertyId')
  findOne(
    @Param('meaningId', ParseIntPipe) meaningId: number,
    @Param('propertyId', ParseIntPipe) propertyId: number,
  ) {
    return this.meaningPropertyService.findOne(meaningId, propertyId);
  }

  @RequirePermission(PERMISSIONS.MEANING_PROPERTIES.DELETE)
  @Delete(':meaningId/:propertyId')
  remove(
    @Param('meaningId', ParseIntPipe) meaningId: number,
    @Param('propertyId', ParseIntPipe) propertyId: number,
  ) {
    return this.meaningPropertyService.remove(meaningId, propertyId);
  }
}
