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
import { PartOfSpeechService } from './part-of-speech.service';
import { CreatePartOfSpeechDto } from './dto/create-part-of-speech.dto';
import { UpdatePartOfSpeechDto } from './dto/update-part-of-speech.dto';
import { QueryPartOfSpeechDto } from './dto/query-part-of-speech.dto';

@ApiTags('Parts of speech')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('parts-of-speech')
export class PartOfSpeechController {
  constructor(private readonly partOfSpeechService: PartOfSpeechService) {}

  @RequirePermission(PERMISSIONS.PARTS_OF_SPEECH.CREATE)
  @Post()
  create(@Body() dto: CreatePartOfSpeechDto) {
    return this.partOfSpeechService.create(dto);
  }

  @Get()
  findAll(@Query() query: QueryPartOfSpeechDto) {
    return this.partOfSpeechService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.partOfSpeechService.findOne(id);
  }

  @RequirePermission(PERMISSIONS.PARTS_OF_SPEECH.UPDATE)
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePartOfSpeechDto) {
    return this.partOfSpeechService.update(id, dto);
  }

  @RequirePermission(PERMISSIONS.PARTS_OF_SPEECH.DELETE)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.partOfSpeechService.remove(id);
  }
}
