import { Injectable } from '@nestjs/common';
import { DataPort } from './data-storage/data.port';
import { UserEntity } from './data-storage/user.entity';

@Injectable()
export class UsersService {
  constructor(private readonly dataStorage: DataPort) {}
  async getUsers(): Promise<UserEntity[]> {
    return this.dataStorage.getUsers();
  }
  async getUserById(id: string): Promise<UserEntity | null> {
    return this.dataStorage.getUserById(id);
  }
  async createUser({
    firstname,
    lastname,
    email,
  }: UserEntity): Promise<UserEntity> {
    return this.dataStorage.createUser({ firstname, lastname, email });
  }
  async deleteUser(id: string): Promise<{ id: string; success: boolean }> {
    return this.dataStorage.deleteUser(id);
  }

  async updateUser(updatedUser: UserEntity): Promise<UserEntity | null> {
    return this.dataStorage.updateUser(updatedUser);
  }
}
