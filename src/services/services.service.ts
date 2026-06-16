import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from './service.entity';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(Service)
    private readonly serviceRepository: Repository<Service>,
  ) {}

  async create(createServiceDto: CreateServiceDto & { providerId: number }): Promise<Service> {
    const service = this.serviceRepository.create(createServiceDto);
    return this.serviceRepository.save(service);
  }

  async findAll(): Promise<Service[]> {
    return this.serviceRepository.find({
      relations: {
        provider: true,
      },
    });
  }

  async findOne(id: number): Promise<Service | null> {
    return this.serviceRepository.findOne({
      where: { id },
      relations: {
        provider: true,
      },
    });
  }

  async update(
    id: number,
    updateServiceDto: UpdateServiceDto,
  ): Promise<Service | null> {
    await this.serviceRepository.update(id, updateServiceDto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<boolean> {
    const result = await this.serviceRepository.delete(id);
    return result.affected !== 0;
  }

  async findByProvider(providerId: number): Promise<Service[]> {
    return this.serviceRepository.find({
      where: { provider: { id: providerId } },
      relations: {
        provider: true,
      },
    });
  }
}