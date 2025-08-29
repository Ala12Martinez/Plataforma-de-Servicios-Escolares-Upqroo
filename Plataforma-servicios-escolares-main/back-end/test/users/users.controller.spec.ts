/* eslint-disable @typescript-eslint/no-unused-vars */
import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UsersController } from '../../src/users/users.controller';
import { UsersService } from '../../src/users/users.service';
import { User } from '../../src/users/entities/user.entity';
import { Roles } from '../../src/users/decorators/roles.decorator';
import { RolesGuard } from '../../src/users/guards/roles.guard';
import { AuthGuard } from '../../src/users/guards/auth.guard';

describe('UsersController', () => {
  let controller: UsersController;
  let service: UsersService;

  // Mocks para UsersService
  const mockUsersService = {
    getAll: jest.fn(),
    getOne: jest.fn(),
    createUser: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  // Mocks para los guards
  const mockAuthGuard = {
    canActivate: jest.fn().mockReturnValue(true),
  };

  const mockRolesGuard = {
    canActivate: jest.fn().mockReturnValue(true),
  };

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [
        {
          provide: UsersService,
          useValue: mockUsersService,
        },
        {
          provide: AuthGuard,
          useValue: mockAuthGuard,
        },
        {
          provide: RolesGuard,
          useValue: mockRolesGuard,
        },
        Reflector, // Necesario para los decoradores de roles
      ],
    })
      .overrideGuard(AuthGuard)
      .useValue(mockAuthGuard)
      .overrideGuard(RolesGuard)
      .useValue(mockRolesGuard)
      .compile();

    controller = moduleRef.get<UsersController>(UsersController);
    service = moduleRef.get<UsersService>(UsersService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('getAllUsers', () => {
    it('debería retornar un arreglo de usuarios', async () => {
      const result: User[] = [
        { id: 1, email: 'test@example.com', role: 'admin' },
      ];

      mockUsersService.getAll.mockResolvedValue(result);

      expect(await controller.getAllUsers()).toBe(result);
      expect(mockUsersService.getAll).toHaveBeenCalled();
    });
  });

  describe('createUser', () => {
    it('debería crear y retornar un usuario', async () => {
      const email = 'newuser@example.com';
      const role = 'user';
      const createdUser = { id: 2, email, role };

      mockUsersService.createUser.mockResolvedValue(createdUser);

      expect(await controller.createUser(email, role)).toBe(createdUser);
      expect(mockUsersService.createUser).toHaveBeenCalledWith(email, role);
    });

    it('debería lanzar BadRequestException si falta email o role', async () => {
      await expect(controller.createUser('', 'user')).rejects.toThrow(
        BadRequestException,
      );
      await expect(
        controller.createUser('test@example.com', ''),
      ).rejects.toThrow(BadRequestException);
      await expect(controller.createUser('', '')).rejects.toThrow(
        BadRequestException,
      );
    });
  });

  describe('getUser', () => {
    it('debería retornar un usuario', async () => {
      const userId = 1;
      const foundUser = {
        id: userId,
        email: 'test@example.com',
        role: 'admin',
      };

      mockUsersService.getOne.mockResolvedValue(foundUser);

      expect(await controller.getUser(userId)).toBe(foundUser);
      expect(mockUsersService.getOne).toHaveBeenCalledWith(userId);
    });

    it('debería lanzar NotFoundException si el usuario no existe', async () => {
      const userId = 999;

      mockUsersService.getOne.mockRejectedValue(new NotFoundException());

      await expect(controller.getUser(userId)).rejects.toThrow(
        NotFoundException,
      );
      expect(mockUsersService.getOne).toHaveBeenCalledWith(userId);
    });
  });

  describe('updateUser', () => {
    it('debería actualizar y retornar el usuario', async () => {
      const userId = 1;
      const updateData: Partial<User> = { role: 'superadmin' };
      const updatedUser = {
        id: userId,
        email: 'test@example.com',
        role: 'superadmin',
      };

      mockUsersService.update.mockResolvedValue(updatedUser);

      expect(await controller.updateUser(userId, updateData)).toBe(updatedUser);
      expect(mockUsersService.update).toHaveBeenCalledWith(userId, updateData);
    });
  });

  describe('deleteUser', () => {
    it('debería eliminar el usuario y retornar un mensaje', async () => {
      const userId = 1;

      mockUsersService.delete.mockResolvedValue(undefined);

      const result = await controller.deleteUser(userId);

      expect(result).toEqual({
        message: `Usuario con ID ${userId} eliminado correctamente`,
      });
      expect(mockUsersService.delete).toHaveBeenCalledWith(userId);
    });
  });
});
