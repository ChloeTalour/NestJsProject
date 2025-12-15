import { Injectable } from '@nestjs/common';
import { DataPort } from '../data.port';
import { UserEntity } from '../user.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { UserDbEntity } from './user.database-entity';

@Injectable()
export class TypeOrmData implements DataPort {
  constructor(
    @InjectRepository(UserDbEntity)
    private readonly usersRepository: Repository<UserDbEntity>,
  ) {}

  async getUsers(): Promise<UserEntity[]> {
    return this.usersRepository.find();
  }

  async getUserById(id: string): Promise<UserEntity | null> {
    return this.usersRepository.findOneBy({ id });
  }

  async createUser(user: Partial<UserEntity>): Promise<UserEntity> {
    const newUser = this.usersRepository.create(user);
    return this.usersRepository.save(newUser);
  }

  async updateUser(updatedUser: UserEntity): Promise<UserEntity | null> {
    const { id } = updatedUser;
    if (id) {
      await this.usersRepository.update(id, updatedUser);
      return this.usersRepository.findOneBy({ id });
    }
    return null;
  }

  async deleteUser(id: string): Promise<{ id: string; success: boolean }> {
    const result = await this.usersRepository.delete({ id });
    return { id, success: (result.affected ?? 0) > 0 };
  }
}
