import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ApiAuth } from '../../common/decorator/api-auth.decorator';
import { UserId } from '../../common/decorator/current-user.decorator';
import { AuthGuard } from '../../common/guard/jwt-auth.guard';
import { CreateWordListDto } from './dto/create-word-list.dto';
import { CreateWordListItemDto } from './dto/create-word-list-item.dto';
import { UpdateWordListDto } from './dto/update-word-list.dto';
import { WordListService } from './word-list.service';

@ApiTags('Word lists')
@ApiAuth()
@UseGuards(AuthGuard)
@Controller('word-lists')
export class WordListController {
  constructor(private readonly service: WordListService) {}

  @Get()
  findAll(@UserId() userId: number) {
    return this.service.findAll(userId);
  }

  @Post()
  create(@UserId() userId: number, @Body() dto: CreateWordListDto) {
    return this.service.create(userId, dto);
  }

  @Get(':id')
  findOne(@UserId() userId: number, @Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(userId, id);
  }

  @Patch(':id')
  update(
    @UserId() userId: number,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateWordListDto,
  ) {
    return this.service.update(userId, id, dto);
  }

  @Delete(':id')
  remove(@UserId() userId: number, @Param('id', ParseIntPipe) id: number) {
    return this.service.remove(userId, id);
  }

  @Post(':id/items')
  addWord(
    @UserId() userId: number,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateWordListItemDto,
  ) {
    return this.service.addWord(userId, id, dto.wordId);
  }

  @Delete(':id/items/:wordId')
  removeWord(
    @UserId() userId: number,
    @Param('id', ParseIntPipe) id: number,
    @Param('wordId', ParseIntPipe) wordId: number,
  ) {
    return this.service.removeWord(userId, id, wordId);
  }
}
