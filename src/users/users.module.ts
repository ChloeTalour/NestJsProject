import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { DataPort } from './data-storage/data.port';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserDbEntity } from './data-storage/typeorm/user.database-entity';
import { TypeOrmData } from './data-storage/typeorm/typeorm.adapter';

@Module({
  imports: [TypeOrmModule.forFeature([UserDbEntity])],
  controllers: [UsersController],
  providers: [
    UsersService,
    {
      provide: DataPort,
      useClass: TypeOrmData,
    },
  ],
})
export class UsersModule {}
