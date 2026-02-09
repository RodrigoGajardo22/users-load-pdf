import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
    getHello(): string {
    return 'Hola mundo, te saludo desde UsersService!';
  }
}
