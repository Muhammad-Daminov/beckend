import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { successRes } from '../../common/helper/success-response';
import { CreateWordListDto } from './dto/create-word-list.dto';
import { UpdateWordListDto } from './dto/update-word-list.dto';

const WORD_DETAIL = {
  dictionary: { include: { sourceLanguage: true, targetLanguage: true } },
  partOfSpeech: { include: { language: true } },
  meanings: {
    orderBy: { position: 'asc' as const },
    include: {
      examples: true,
      properties: { include: { property: { include: { category: true } } } },
    },
  },
  pronunciations: { include: { category: true } },
};

@Injectable()
export class WordListService {
  constructor(private readonly db: PrismaService) {}

  async findAll(userId: number) {
    const lists = await this.db.wordList.findMany({
      where: { userId },
      include: {
        category: true,
        _count: { select: { items: true } },
      },
      orderBy: { updatedAt: 'desc' },
    });
    return successRes(lists);
  }

  async create(userId: number, dto: CreateWordListDto) {
    if (dto.categoryId !== undefined) {
      await this.ensureCategoryOwner(userId, dto.categoryId);
    }
    const list = await this.db.wordList.create({
      data: {
        userId,
        categoryId: dto.categoryId,
        title: dto.title.trim(),
        description: dto.description?.trim() || null,
      },
      include: { category: true, _count: { select: { items: true } } },
    });
    return successRes(list, 201);
  }

  async findOne(userId: number, id: number) {
    const list = await this.db.wordList.findFirst({
      where: { id, userId },
      include: {
        category: true,
        items: {
          orderBy: { createdAt: 'desc' },
          include: { word: { include: WORD_DETAIL } },
        },
      },
    });
    if (!list) {
      throw new NotFoundException('So‘zlar ro‘yxati topilmadi');
    }
    return successRes(list);
  }

  async update(userId: number, id: number, dto: UpdateWordListDto) {
    await this.ensureListOwner(userId, id);
    if (dto.categoryId !== undefined && dto.categoryId !== null) {
      await this.ensureCategoryOwner(userId, dto.categoryId);
    }
    const list = await this.db.wordList.update({
      where: { id },
      data: {
        ...(dto.title !== undefined && { title: dto.title.trim() }),
        ...(dto.description !== undefined && {
          description: dto.description.trim() || null,
        }),
        ...(dto.categoryId !== undefined && { categoryId: dto.categoryId }),
      },
      include: { category: true, _count: { select: { items: true } } },
    });
    return successRes(list);
  }

  async remove(userId: number, id: number) {
    await this.ensureListOwner(userId, id);
    await this.db.wordList.delete({ where: { id } });
    return successRes({});
  }

  async addWord(userId: number, listId: number, wordId: number) {
    await this.ensureListOwner(userId, listId);
    const word = await this.db.word.findUnique({
      where: { id: wordId },
      select: { id: true },
    });
    if (!word) {
      throw new NotFoundException('So‘z topilmadi');
    }
    const item = await this.db.wordListItem.upsert({
      where: { wordListId_wordId: { wordListId: listId, wordId } },
      update: {},
      create: { wordListId: listId, wordId },
      include: { word: { include: WORD_DETAIL } },
    });
    return successRes(item, 201);
  }

  async removeWord(userId: number, listId: number, wordId: number) {
    await this.ensureListOwner(userId, listId);
    const result = await this.db.wordListItem.deleteMany({
      where: { wordListId: listId, wordId },
    });
    if (!result.count) {
      throw new NotFoundException('So‘z ushbu ro‘yxatda topilmadi');
    }
    return successRes({});
  }

  private async ensureListOwner(userId: number, id: number) {
    const list = await this.db.wordList.findFirst({
      where: { id, userId },
      select: { id: true },
    });
    if (!list) {
      throw new NotFoundException('So‘zlar ro‘yxati topilmadi');
    }
  }

  private async ensureCategoryOwner(userId: number, id: number) {
    const category = await this.db.wordListCategory.findFirst({
      where: { id, userId },
      select: { id: true },
    });
    if (!category) {
      throw new NotFoundException('Ro‘yxat turi topilmadi');
    }
  }
}
