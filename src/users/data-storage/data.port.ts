import { UserEntity } from './user.entity';

export abstract class DataPort {
  abstract getUsers(): Promise<UserEntity[]>;
  abstract createUser({
    email,
    firstname,
    lastname,
  }: UserEntity): Promise<UserEntity>;
  abstract getUserById(id: string): Promise<UserEntity | null>;
  abstract deleteUser(id: string): Promise<{ id: string; success: boolean }>;
  abstract updateUser(updatedUser: UserEntity): Promise<UserEntity | null>;
}
