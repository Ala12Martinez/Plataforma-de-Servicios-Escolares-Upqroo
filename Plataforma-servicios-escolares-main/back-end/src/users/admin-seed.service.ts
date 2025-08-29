import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { UsersService } from './users.service';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AdminSeedService implements OnModuleInit {
  private readonly logger = new Logger(AdminSeedService.name);

  constructor(
    private readonly usersService: UsersService,
    private readonly configService: ConfigService,
  ) {}

  async onModuleInit() {
    await this.createAdminUser();
  }

  private async createAdminUser() {
    const adminEmail = this.configService.get<string>('ADMIN_EMAIL');
    const adminRole = this.configService.get<string>('ADMIN_ROLE');

    const existingAdmin = await this.usersService.findByEmail(adminEmail);
    if (existingAdmin) {
      this.logger.log('Admin user already exists, skipping creation.');
      return;
    }

    await this.usersService.createUser(adminEmail, adminRole);
    this.logger.log('Admin user created successfully.');
  }
}
