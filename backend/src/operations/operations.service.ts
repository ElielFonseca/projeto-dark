import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { OperationStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOperationDto, UpdateOperationDto } from './operations.dto';
import { XP_REWARDS, getLevelInfo } from '../common/utils/xp.util';

@Injectable()
export class OperationsService {
  constructor(private prisma: PrismaService) {}

  findAllByUser(userId: string) {
    return this.prisma.operation.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async create(userId: string, dto: CreateOperationDto) {
    return this.prisma.operation.create({
      data: {
        title: dto.title,
        description: dto.description,
        userId,
      },
    });
  }

  async update(userId: string, id: string, dto: UpdateOperationDto) {
    const operation = await this.prisma.operation.findUnique({
      where: { id },
    });

    if (!operation) {
      throw new NotFoundException('Operação não encontrada');
    }

    if (operation.userId !== userId) {
      throw new ForbiddenException('Acesso negado');
    }

    let xpGained = 0;
    const updateData: Prisma.OperationUpdateInput = { ...dto };

    if (dto.status && dto.status !== operation.status) {
      if (
        dto.status === OperationStatus.IN_PROGRESS &&
        !operation.xpInProgressAwarded
      ) {
        xpGained += XP_REWARDS.IN_PROGRESS;
        updateData.xpInProgressAwarded = true;
      }

      if (
        dto.status === OperationStatus.COMPLETED &&
        !operation.xpCompletedAwarded
      ) {
        xpGained += XP_REWARDS.COMPLETED;
        updateData.xpCompletedAwarded = true;
      }
    }

    const [updatedOperation, updatedUser] = await this.prisma.$transaction(
      async (tx) => {
        const op = await tx.operation.update({
          where: { id },
          data: updateData,
        });

        let user = await tx.user.findUnique({ where: { id: userId } });

        if (xpGained > 0 && user) {
          user = await tx.user.update({
            where: { id: userId },
            data: { xp: { increment: xpGained } },
          });
        }

        return [op, user];
      },
    );

    const levelInfo = getLevelInfo(updatedUser?.xp ?? 0);

    return {
      operation: updatedOperation,
      xpGained,
      levelInfo,
    };
  }

  async remove(userId: string, id: string) {
    const operation = await this.prisma.operation.findUnique({
      where: { id },
    });

    if (!operation) {
      throw new NotFoundException('Operação não encontrada');
    }

    if (operation.userId !== userId) {
      throw new ForbiddenException('Acesso negado');
    }

    await this.prisma.operation.delete({ where: { id } });
    return { message: 'Operação removida' };
  }
}
