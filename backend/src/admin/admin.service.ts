import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { Prisma, Role } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto, UpdateUserDto } from './admin.dto';
import { PaginationDto } from '../common/dto/pagination.dto';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  async getDashboard() {
    const [
      totalUsers,
      activeUsers,
      inactiveUsers,
      totalOperations,
      adminCount,
      publicRegistrations,
      adminCreated,
      operationsByStatus,
      recentUsers,
    ] = await Promise.all([
      this.prisma.user.count(),
      this.prisma.user.count({ where: { status: 'ACTIVE' } }),
      this.prisma.user.count({ where: { status: 'INACTIVE' } }),
      this.prisma.operation.count(),
      this.prisma.user.count({ where: { role: 'ADMIN' } }),
      this.prisma.user.count({ where: { createdBy: null, role: 'USER' } }),
      this.prisma.user.count({ where: { createdBy: { not: null } } }),
      this.prisma.operation.groupBy({
        by: ['status'],
        _count: { status: true },
      }),
      this.prisma.user.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        select: { id: true, name: true, email: true, role: true, createdAt: true },
      }),
    ]);

    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
    sixMonthsAgo.setDate(1);
    sixMonthsAgo.setHours(0, 0, 0, 0);

    const usersRaw = await this.prisma.user.findMany({
      where: { createdAt: { gte: sixMonthsAgo } },
      select: { createdAt: true, createdBy: true },
    });

    const usersByMonth = this.buildMonthlyChart(usersRaw);
    const usersOriginByMonth = this.buildMonthlyOriginChart(usersRaw);

    return {
      totalUsers,
      activeUsers,
      inactiveUsers,
      totalOperations,
      adminCount,
      publicRegistrations,
      adminCreated,
      charts: {
        usersByMonth,
        usersOriginByMonth,
        operationsByStatus: operationsByStatus.map((o) => ({
          status: o.status,
          count: o._count.status,
        })),
        userOrigin: [
          { name: 'Cadastro público', value: publicRegistrations },
          { name: 'Criado pelo admin', value: adminCreated },
        ],
      },
      recentUsers,
    };
  }

  private buildMonthlyOriginChart(users: { createdAt: Date; createdBy: string | null }[]) {
    const months: Record<string, { publico: number; admin: number }> = {};
    const now = new Date();

    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      months[key] = { publico: 0, admin: 0 };
    }

    for (const user of users) {
      const d = new Date(user.createdAt);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      if (!(key in months)) continue;

      if (user.createdBy) {
        months[key].admin++;
      } else {
        months[key].publico++;
      }
    }

    return Object.entries(months).map(([month, data]) => ({
      month: this.formatMonth(month),
      publico: data.publico,
      admin: data.admin,
      total: data.publico + data.admin,
    }));
  }

  private buildMonthlyChart(users: { createdAt: Date }[]) {
    const months: Record<string, number> = {};
    const now = new Date();

    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      months[key] = 0;
    }

    for (const user of users) {
      const d = new Date(user.createdAt);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      if (key in months) months[key]++;
    }

    return Object.entries(months).map(([month, count]) => ({
      month: this.formatMonth(month),
      count,
    }));
  }

  private formatMonth(key: string) {
    const [year, month] = key.split('-');
    const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
    return `${months[parseInt(month, 10) - 1]}/${year.slice(2)}`;
  }

  async findAllUsers(query: PaginationDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const skip = (page - 1) * limit;

    const where: Prisma.UserWhereInput = {};

    if (query.search) {
      where.OR = [
        { name: { contains: query.search, mode: 'insensitive' } },
        { email: { contains: query.search, mode: 'insensitive' } },
      ];
    }

    if (query.role) where.role = query.role;
    if (query.status) where.status = query.status;

    const [items, total] = await Promise.all([
      this.prisma.user.findMany({
        where,
        skip,
        take: limit,
        select: {
          id: true,
          email: true,
          name: true,
          role: true,
          status: true,
          xp: true,
          createdBy: true,
          createdAt: true,
          creator: { select: { name: true, email: true } },
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.user.count({ where }),
    ]);

    return {
      items,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async createUser(adminId: string, dto: CreateUserDto) {
    const exists = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (exists) {
      throw new ConflictException('Email já cadastrado');
    }

    return this.prisma.user.create({
      data: {
        email: dto.email,
        password: await bcrypt.hash(dto.password, 10),
        name: dto.name,
        role: dto.role ?? Role.USER,
        createdBy: adminId,
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        status: true,
        createdBy: true,
        createdAt: true,
      },
    });
  }

  async updateUser(id: string, dto: UpdateUserDto) {
    const user = await this.prisma.user.findUnique({ where: { id } });

    if (!user) {
      throw new NotFoundException('Usuário não encontrado');
    }

    return this.prisma.user.update({
      where: { id },
      data: dto,
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        status: true,
        createdAt: true,
      },
    });
  }

  async deleteUser(id: string) {
    const user = await this.prisma.user.findUnique({ where: { id } });

    if (!user) {
      throw new NotFoundException('Usuário não encontrado');
    }

    await this.prisma.user.delete({ where: { id } });
    return { message: 'Usuário removido com sucesso' };
  }
}
