// import { Injectable } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';
// import { User } from './user.entity';
// import * as bcrypt from 'bcryptjs';

// @Injectable()
// export class UsersService {
//   constructor(
//     @InjectRepository(User)
//     private usersRepository: Repository<User>,
//   ) {}

//   async findByEmail(email: string) {
//     return this.usersRepository.findOne({ where: { email } });
//   }

//   async findAll() {
//     return this.usersRepository.find();
//   }

//   async findById(id: string) {
//     return this.usersRepository.findOne({ where: { id } });
//   }

//   async create(userData: Partial<User>) {
//     const user = this.usersRepository.create(userData);
//     return this.usersRepository.save(user);
//   }

//   async setRefreshToken(userId: string, refreshToken: string) {
//     const hashedRefreshToken = await bcrypt.hash(refreshToken, 10);
//     await this.usersRepository.update(userId, { hashedRefreshToken });
//   }

//   async removeRefreshToken(userId: string) {
//     await this.usersRepository.update(userId, { hashedRefreshToken: null });
//   }

//   async getUserIfRefreshTokenMatches(refreshToken: string, userId: string) {
//     const user = await this.findById(userId);
//     if (!user || !user.hashedRefreshToken) return null;

//     const isMatch = await bcrypt.compare(refreshToken, user.hashedRefreshToken);
//     if (!isMatch) return null;

//     const { password, hashedRefreshToken, ...safeUser } = user as any;
//     return safeUser;
//   }
// }

// users.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async findByEmail(email: string) {
    return this.usersRepository.findOne({ where: { email } });
  }

  // ✅ Return all users without password and hashedRefreshToken
  async findAll() {
    const users = await this.usersRepository.find();
    return users.map(({ password, hashedRefreshToken, ...safe }) => safe);
  }

  // ✅ Return a single user without password and hashedRefreshToken
  async findById(id: string) {
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) return null;

    const { password, hashedRefreshToken, ...safe } = user;
    return safe;
  }

  async create(userData: Partial<User>) {
    const user = this.usersRepository.create(userData);
    return this.usersRepository.save(user);
  }

  async setRefreshToken(userId: string, refreshToken: string) {
    const hashedRefreshToken = await bcrypt.hash(refreshToken, 10);
    await this.usersRepository.update(userId, { hashedRefreshToken });
  }

  async removeRefreshToken(userId: string) {
    await this.usersRepository.update(userId, { hashedRefreshToken: null });
  }

  async getUserIfRefreshTokenMatches(refreshToken: string, userId: string) {
    // fetch full user including hashedRefreshToken
    const user = await this.usersRepository.findOne({ where: { id: userId } });
    if (!user || !user.hashedRefreshToken) return null;

    const isMatch = await bcrypt.compare(refreshToken, user.hashedRefreshToken);
    if (!isMatch) return null;

    // strip sensitive fields before returning
    const { password, hashedRefreshToken, ...safeUser } = user;
    return safeUser;
  }
}
