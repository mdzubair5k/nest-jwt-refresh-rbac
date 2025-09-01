import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: +(process.env.DB_PORT || 3306),
      username: process.env.DB_USER || 'root',
      password: process.env.DB_PASS || 'Asdf1091@@@',
      database: process.env.DB_NAME || 'nest_auth_demo',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, //  only for development
    }),
    UsersModule,
    AuthModule,
  ],
})
export class AppModule {}
