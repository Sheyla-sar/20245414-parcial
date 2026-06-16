import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({
      where: { email },
    });
  }

  async findById(id: number): Promise<User | null> {
    return this.userRepository.findOne({
      where: { id },
    });
  }

  async findOrCreateByEmail(userData: {
    email: string;
    name?: string;
    password?: string;
  }): Promise<User> {
    const existingUser = await this.findByEmail(userData.email);

    if (existingUser) {
      return existingUser;
    }

    const newUser = this.userRepository.create(userData);
    return this.userRepository.save(newUser);
  }

  async create(userData: {
    email: string;
    name: string;
    password: string;
  }): Promise<User> {
    const user = this.userRepository.create(userData);
    return this.userRepository.save(user);
  }

  async findAll(): Promise<User[]> {
    return this.userRepository.find();
  }
}
