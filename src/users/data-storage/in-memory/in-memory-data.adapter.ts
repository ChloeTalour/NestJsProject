import { Injectable } from '@nestjs/common';
import { DataPort } from '../data.port';
import { UserEntity } from '../user.entity';
import { randomUUID } from 'crypto';

@Injectable()
export class InMemoryData implements DataPort {
  private users: UserEntity[] = [
    {
      id: 'f36bdfe5-f37e-4806-89c7-bbabbd851def',
      email: 'toto@gmail.com',
      firstname: 'Toto',
      lastname: 'NomDeFamille',
    },
    {
      id: '5a63c74e-1365-4158-818b-34bf412c05fc',
      email: 'marie.tri@gmail.com',
      firstname: 'Marie',
      lastname: 'Tri',
    },
  ];

  getUsers(): Promise<UserEntity[]> {
    return new Promise((resolve) => resolve(this.users));
  }

  async createUser({
    email,
    lastname,
    firstname,
  }: UserEntity): Promise<UserEntity> {
    const newUser: UserEntity = {
      id: randomUUID(),
      email,
      lastname,
      firstname,
    };
    this.users.push(newUser);
    return new Promise((resolve) => resolve(newUser));
  }

  async getUserById(id: string): Promise<UserEntity> {
    const userById = this.users.filter((user) => user.id === id);
    return new Promise((resolve) => resolve(userById[0]));
  }

  async deleteUser(id: string): Promise<{ id: string; success: boolean }> {
    const newUsers = this.users.filter((user) => user.id !== id);
    this.users = newUsers;
    return new Promise((resolve) => resolve({ id, success: true }));
  }

  async updateUser(updatedUser: UserEntity): Promise<UserEntity | null> {
    const userById = this.users.filter((user) => user.id === updatedUser.id);
    return new Promise((resolve) => resolve(userById[0]));
  }
}
