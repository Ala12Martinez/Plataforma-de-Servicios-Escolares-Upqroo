import {
  Controller,
  Get,
  Param,
  Delete,
  Patch,
  Body,
  BadRequestException,
  Post,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { User } from '../users/entities/user.entity';
import { Roles } from '../users/decorators/roles.decorator';
import { AuthGuard } from '../users/guards/auth.guard';
import { RolesGuard } from '../users/guards/roles.guard';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('Users')
@ApiBearerAuth('JWT-auth')
@Controller('users')
@UseGuards(AuthGuard, RolesGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @Roles('admin')
  async getAllUsers(): Promise<User[]> {
    return this.usersService.getAll();
  }

  @Post()
  @Roles('admin')
  async createUser(
    @Body('email') email: string,
    @Body('role') role: string,
  ): Promise<User> {
    if (!email || !role) {
      throw new BadRequestException('Email y rol son requeridos');
    }
    return this.usersService.createUser(email, role);
  }

  @Get(':id')
  @Roles('admin')
  async getUser(@Param('id') id: number): Promise<User> {
    return this.usersService.getOne(id);
  }

  @Delete(':id')
  @Roles('admin')
  async deleteUser(@Param('id') id: number): Promise<{ message: string }> {
    await this.usersService.delete(id);
    return { message: `Usuario con ID ${id} eliminado correctamente` };
  }

  @Patch(':id')
  @Roles('admin')
  async updateUser(
    @Param('id') id: number,
    @Body() data: Partial<User>,
  ): Promise<User> {
    return this.usersService.update(id, data);
  }
}
