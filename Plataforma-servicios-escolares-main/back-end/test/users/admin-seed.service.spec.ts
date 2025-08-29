/* eslint-disable @typescript-eslint/no-unused-vars */
import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { Logger } from '@nestjs/common';
import { UsersService } from '../../src/users/users.service';
import { AdminSeedService } from '../../src/users/admin-seed.service';

describe('AdminSeedService', () => {
  let service: AdminSeedService;
  let usersService: UsersService;
  let configService: ConfigService;
  let logger: Logger;

  // Mocks
  const mockUsersService = {
    findByEmail: jest.fn(),
    createUser: jest.fn(),
  };

  const mockConfigService = {
    get: jest.fn(),
  };

  const mockLogger = {
    log: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AdminSeedService,
        {
          provide: UsersService,
          useValue: mockUsersService,
        },
        {
          provide: ConfigService,
          useValue: mockConfigService,
        },
      ],
    }).compile();

    service = module.get<AdminSeedService>(AdminSeedService);
    usersService = module.get<UsersService>(UsersService);
    configService = module.get<ConfigService>(ConfigService);

    // Reemplazar el logger por nuestro mock
    (service as any).logger = mockLogger;

    jest.clearAllMocks();
  });

  describe('onModuleInit', () => {
    it('debería llamar a createAdminUser', async () => {
      const createAdminUserSpy = jest
        .spyOn(service as any, 'createAdminUser')
        .mockResolvedValue(undefined);

      await service.onModuleInit();

      expect(createAdminUserSpy).toHaveBeenCalled();
    });
  });

  describe('createAdminUser', () => {
    const adminEmail = 'admin@example.com';
    const adminRole = 'admin';

    beforeEach(() => {
      // Configurar los valores de retorno de ConfigService.get
      mockConfigService.get.mockImplementation((key: string) => {
        if (key === 'ADMIN_EMAIL') return adminEmail;
        if (key === 'ADMIN_ROLE') return adminRole;
        return null;
      });
    });

    it('debería crear el usuario administrador si no existe', async () => {
      mockUsersService.findByEmail.mockResolvedValue(null); // Usuario no existe

      await (service as any).createAdminUser();

      expect(configService.get).toHaveBeenCalledWith('ADMIN_EMAIL');
      expect(configService.get).toHaveBeenCalledWith('ADMIN_ROLE');
      expect(usersService.findByEmail).toHaveBeenCalledWith(adminEmail);
      expect(usersService.createUser).toHaveBeenCalledWith(
        adminEmail,
        adminRole,
      );
      expect(mockLogger.log).toHaveBeenCalledWith(
        'Admin user created successfully.',
      );
    });

    it('no debería crear el usuario administrador si ya existe', async () => {
      const existingUser = { id: 1, email: adminEmail, role: adminRole };
      mockUsersService.findByEmail.mockResolvedValue(existingUser); // Usuario existe

      await (service as any).createAdminUser();

      expect(configService.get).toHaveBeenCalledWith('ADMIN_EMAIL');
      expect(configService.get).toHaveBeenCalledWith('ADMIN_ROLE');
      expect(usersService.findByEmail).toHaveBeenCalledWith(adminEmail);
      expect(usersService.createUser).not.toHaveBeenCalled();
      expect(mockLogger.log).toHaveBeenCalledWith(
        'Admin user already exists, skipping creation.',
      );
    });
  });
});
