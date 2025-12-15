import {
  Controller,
  Get,
  Post,
  Body,
  Query,
  Delete,
  Param,
  ClassSerializerInterceptor,
  UseInterceptors,
  Put,
} from '@nestjs/common';
import { UsersService } from './users.service';
import type { UserEntity } from './data-storage/user.entity';

@UseInterceptors(ClassSerializerInterceptor)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  async getUsers(@Query('id') id?: string): Promise<UserEntity | UserEntity[]> {
    if (id) {
      const result = await this.usersService.getUserById(id);
      if (result) {
        return result;
      }
    }
    return this.usersService.getUsers();
  }

  @Post()
  createUser(
    @Body() { email, firstname, lastname }: UserEntity,
  ): Promise<UserEntity> {
    return this.usersService.createUser({ email, firstname, lastname });
  }

  @Delete(':id')
  deleteUser(@Param('id') id: string) {
    return this.usersService.deleteUser(id);
  }

  @Put(':id')
  updateUser(@Param('id') id: string, @Body() updatedUser: UserEntity) {
    return this.usersService.updateUser({ id, ...updatedUser });
  }
}
