// import { Controller, Get, Request, UseGuards } from '@nestjs/common';
// import { JwtAuthGuard } from '../auth/jwt-auth.guard';
// import { Roles } from '../auth/roles.decorator';
// import { RolesGuard } from '../auth/roles.guard';
// import { UsersService } from './users.service';

// @Controller('users')
// export class UsersController {
//   constructor(private usersService: UsersService) {}

//   // Profile route (any logged-in user)
//   @UseGuards(JwtAuthGuard)
//   @Get('profile')
//   getProfile(@Request() req) {
//     return req.user; // set by JwtStrategy.validate
//   }

//   // Admin-only route
//   @UseGuards(JwtAuthGuard, RolesGuard)
//   @Roles('admin')
//   @Get()
//   findAll() {
//     return this.usersService.findAll();
//   }
// }

// users.controller.ts
import { Controller, Get, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  // ✅ Profile route (any logged-in user)
  @UseGuards(JwtAuthGuard)
  @Get('profile')
  async getProfile(@Request() req) {
    return this.usersService.findById(req.user.id);
  }

  // ✅ Admin-only route
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Get()
  async findAll() {
    return this.usersService.findAll();
  }
}
