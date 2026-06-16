import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { ServicesService } from '../services/services.service';
import { PublicServiceDto } from './dto/public-service.dto';

@ApiTags('public')
@Controller('public')
export class PublicController {
  constructor(private readonly servicesService: ServicesService) {}

  @Get('services')
  @ApiOperation({ summary: 'Obtener todos los servicios disponibles (público)' })
  async getPublicServices(): Promise<PublicServiceDto[]> {
    const services = await this.servicesService.findAll();

    return services.map((service) => ({
      id: service.id,
      title: service.title,
      category: service.category,
      description: service.description,
      price: service.price,
      providerName: service.provider?.name ?? 'Proveedor desconocido',
    }));
  }
}
