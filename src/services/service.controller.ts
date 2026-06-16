import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
  BadRequestException,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ServicesService } from './services.service';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('services')
@Controller('services')
export class ServiceController {
  constructor(private readonly servicesService: ServicesService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Crear nuevo servicio (requiere autenticación)' })
  async create(
    @Body() createServiceDto: CreateServiceDto,
    @Request() req: any,
  ) {
    const providerId = req.user?.userId;

    if (!providerId) {
      throw new BadRequestException('Usuario no autenticado correctamente');
    }

    return this.servicesService.create({
      ...createServiceDto,
      providerId,
    });
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los servicios' })
  async findAll() {
    return this.servicesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un servicio por ID' })
  async findOne(@Param('id') id: string) {
    return this.servicesService.findOne(+id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Actualizar un servicio' })
  async update(
    @Param('id') id: string,
    @Body() updateServiceDto: UpdateServiceDto,
  ) {
    return this.servicesService.update(+id, updateServiceDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Eliminar un servicio' })
  async remove(@Param('id') id: string) {
    const deleted = await this.servicesService.remove(+id);
    return { deleted };
  }

  @Get('provider/:providerId')
  @ApiOperation({ summary: 'Obtener servicios de un freelancer' })
  async findByProvider(@Param('providerId') providerId: string) {
    return this.servicesService.findByProvider(+providerId);
  }
}