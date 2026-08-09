import { InjectRepository } from '@nestjs/typeorm';
import { Users } from './users.entity';
import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { createUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersRepository {
  constructor(
    @InjectRepository(Users)
    private repository: Repository<Users>,
  ) {}

  async createUser(userDto: createUserDto): Promise<void> {
    const newUser = this.repository.create(userDto);
    this.repository.save(newUser);
  }
}
