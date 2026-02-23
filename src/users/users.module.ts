import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';    
import { UsersService } from './services/users.service';
import { UsersController } from './controllers/users.controller';
import { User } from './entities/users.entity';

@Module({
    imports: [TypeOrmModule.forFeature([User])],
    providers: [UsersService],
    controllers: [UsersController],
    exports: [UsersService], // Exportalo para que el seed pueda usarlo
})
export class UsersModule {}
