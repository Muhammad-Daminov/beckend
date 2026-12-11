import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ApiAuth } from '../../common/decorator/api-auth.decorator';
import { UserId } from '../../common/decorator/current-user.decorator';
import { AuthGuard } from '../../common/guard/jwt-auth.guard';
import { CreateWordListCategoryDto } from './dto/create-word-list-category.dto';
import { WordListCategoryService } from './word-list-category.service';

@ApiTags('Word list categories')
@ApiAuth()
@UseGuards(AuthGuard)
@Controller('word-list-categories')
export class WordListCategoryController {
  constructor(private readonly service: WordListCategoryService) {}

  @Get()
  findAll(@UserId() userId: number) {
    return this.service.findAll(userId);
  }

  @Post()
  create(@UserId() userId: number, @Body() dto: CreateWordListCategoryDto) {
    return this.service.create(userId, dto);
  }

  @Delete(':id')
  remove(@UserId() userId: number, @Param('id', ParseIntPipe) id: number) {
    return this.service.remove(userId, id);
  }
}
