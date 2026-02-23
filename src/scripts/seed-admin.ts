import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { UsersService } from '../users/services/users.service'; // Asegúrate de tener el service
//import { UserRole } from '../users/entities/users.entity';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const usersService = app.get(UsersService);

  const adminEmail = 'rodrigoarielgajardo@gmail.com'; // Tu email de perfil
  
  try {
    const admin = await usersService.create({
      email: adminEmail,
      password: 'TuPasswordSeguro123', // El service debería hashearla
      role: 'admin',
    });
    console.log('✅ Usuario Administrador creado:', admin.email);
  } catch (error) {
    console.error('❌ Error o el usuario ya existe:', error.message);
  }

  await app.close();
}

bootstrap();