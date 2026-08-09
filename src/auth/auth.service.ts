import { Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { createUserDto } from './dto/create-user.dto';

@Injectable()
export class AuthService {
  constructor(private usersRepository: UsersRepository) {}

  async signUp(userDto: createUserDto): Promise<void> {
    this.usersRepository.createUser(userDto);
  }
}
