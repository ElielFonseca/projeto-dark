import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { OperationsService } from './operations.service';
import { CreateOperationDto, UpdateOperationDto } from './operations.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@ApiTags('operations')
@ApiBearerAuth()
@Controller('operations')
@UseGuards(JwtAuthGuard)
export class OperationsController {
  constructor(private operationsService: OperationsService) {}

  @Get()
  @ApiOperation({ summary: 'Listar operações do usuário' })
  findAll(@CurrentUser() user: { id: string }) {
    return this.operationsService.findAllByUser(user.id);
  }

  @Post()
  @ApiOperation({ summary: 'Criar nova operação' })
  create(
    @CurrentUser() user: { id: string },
    @Body() dto: CreateOperationDto,
  ) {
    return this.operationsService.create(user.id, dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar operação' })
  update(
    @CurrentUser() user: { id: string },
    @Param('id') id: string,
    @Body() dto: UpdateOperationDto,
  ) {
    return this.operationsService.update(user.id, id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover operação' })
  remove(@CurrentUser() user: { id: string }, @Param('id') id: string) {
    return this.operationsService.remove(user.id, id);
  }
}
