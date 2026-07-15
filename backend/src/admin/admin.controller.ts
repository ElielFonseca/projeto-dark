import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { AdminService } from './admin.service';
import { CreateUserDto, UpdateUserDto } from './admin.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { PaginationDto } from '../common/dto/pagination.dto';

@ApiTags('admin')
@ApiBearerAuth()
@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN)
export class AdminController {
  constructor(private adminService: AdminService) {}

  @Get('dashboard')
  @ApiOperation({ summary: 'Estatísticas e gráficos do painel admin' })
  getDashboard() {
    return this.adminService.getDashboard();
  }

  @Get('users')
  @ApiOperation({ summary: 'Listar usuários com paginação, busca e filtros' })
  findAllUsers(@Query() query: PaginationDto) {
    return this.adminService.findAllUsers(query);
  }

  @Post('users')
  @ApiOperation({ summary: 'Criar novo usuário (admin)' })
  createUser(
    @CurrentUser() admin: { id: string },
    @Body() dto: CreateUserDto,
  ) {
    return this.adminService.createUser(admin.id, dto);
  }

  @Patch('users/:id')
  @ApiOperation({ summary: 'Atualizar usuário' })
  updateUser(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    return this.adminService.updateUser(id, dto);
  }

  @Delete('users/:id')
  @ApiOperation({ summary: 'Remover usuário' })
  deleteUser(@Param('id') id: string) {
    return this.adminService.deleteUser(id);
  }
}
