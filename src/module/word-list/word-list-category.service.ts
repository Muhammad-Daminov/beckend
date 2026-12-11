import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { successRes } from '../../common/helper/success-response';
import { CreateWordListCategoryDto } from './dto/create-word-list-category.dto';

@Injectable()
export class WordListCategoryService {
  constructor(private readonly db: PrismaService) {}

  async findAll(userId: number) {
    const categories = await this.db.wordListCategory.findMany({
      where: { userId },
      include: { _count: { select: { lists: true } } },
      orderBy: { title: 'asc' },
    });
    return successRes(categories);
  }

  async create(userId: number, dto: CreateWordListCategoryDto) {
    const category = await this.db.wordListCategory.create({
      data: {
        userId,
        title: dto.title.trim(),
        description: dto.description?.trim() || null,
      },
    });
    return successRes(category, 201);
  }

  async remove(userId: number, id: number) {
    const result = await this.db.wordListCategory.deleteMany({
      where: { id, userId },
    });
    if (!result.count) {
      throw new NotFoundException('Ro‘yxat turi topilmadi');
    }
    return successRes({});
  }
}
