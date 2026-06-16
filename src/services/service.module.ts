import {Module} from '@nestjs/common';
import {ServicesService} from './services.service';
import {ServiceController} from './service.controller';
import {TypeOrmModule} from '@nestjs/typeorm';
import {Service} from './service.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Service])],
    providers: [ServicesService],
    controllers: [ServiceController],
    exports: [ServicesService, TypeOrmModule],
})
export class ServicesModule {}