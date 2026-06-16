import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/user.entity';

@Injectable()
export class SeedService {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async seed(): Promise<void> {
    const count = await this.userRepository.count();

    if (count > 0) {
      this.logger.log('Database already seeded, skipping...');
      return;
    }

    try {
      const testUser = this.userRepository.create({
        email: 'freelancer@test.com',
        name: 'John Freelancer',
        password: 'test123', // Simple password for testing
      });

      await this.userRepository.save(testUser);
      this.logger.log('Test user created successfully');
      this.logger.log(
        ' Email: freelancer@test.com | Password: test123',
      );
    } catch (error) {
      this.logger.error(' Error seeding database:', error);
      throw error;
    }
  }
}
