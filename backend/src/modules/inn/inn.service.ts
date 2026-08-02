import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class InnService {
  constructor(private prisma: PrismaService) {}

  async findAll(searchTerm?: string) {
    const where: Prisma.InnDirectoryWhereInput = searchTerm
      ? { innName: { contains: searchTerm, mode: 'insensitive' } }
      : {};
    return this.prisma.innDirectory.findMany({ where });
  }

  async findOne(id: string) {
    const inn = await this.prisma.innDirectory.findUnique({ where: { id } });
    if (!inn) throw new NotFoundException('INN not found');
    return inn;
  }
}
