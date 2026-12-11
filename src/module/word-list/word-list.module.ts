import { Module } from '@nestjs/common';
import { WordListCategoryController } from './word-list-category.controller';
import { WordListController } from './word-list.controller';
import { WordListCategoryService } from './word-list-category.service';
import { WordListService } from './word-list.service';

@Module({
  controllers: [WordListCategoryController, WordListController],
  providers: [WordListCategoryService, WordListService],
})
export class WordListModule {}
