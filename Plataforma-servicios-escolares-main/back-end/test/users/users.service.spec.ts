/* eslint-disable @typescript-eslint/no-unused-vars */
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotFoundException, ConflictException } from '@nestjs/common';
import { User } from '../../src/users/entities/user.entity';
import { UsersService } from '../../src/users/users.service';

describe('UsersService', () => {
  let service: UsersService;
  let userRepository: Repository<User>;

  // Crear un mock del repositorio de usuarios
  const mockUserRepository = {
    findOne: jest.fn(),
    find: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(User),
          useValue: mockUserRepository,
        },
      ],
    }).compile();

    service = moduleRef.get<UsersService>(UsersService);
    userRepository = moduleRef.get<Repository<User>>(getRepositoryToken(User));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('findOrCreate', () => {
    it('debería retornar el usuario si existe', async () => {
      const email = 'test@example.com';
      const user = { id: 1, email, role: 'user', password: 'hashed' } as User;
      mockUserRepository.findOne.mockResolvedValue(user);

      const result = await service.findOrCreate(email);

      expect(result).toEqual(user);
      expect(mockUserRepository.findOne).toHaveBeenCalledWith({
        where: { email },
      });
    });

    it('debería lanzar NotFoundException si el usuario no existe', async () => {
      const email = 'test@example.com';
      mockUserRepository.findOne.mockResolvedValue(null);

      await expect(service.findOrCreate(email)).rejects.toThrow(
        NotFoundException,
      );
      expect(mockUserRepository.findOne).toHaveBeenCalledWith({
        where: { email },
      });
    });
  });

  describe('createUser', () => {
    it('debería crear y retornar un nuevo usuario', async () => {
      const email = 'newuser@example.com';
      const role = 'user';
      const user = { email, role } as User;
      const savedUser = { id: 1, ...user } as User;

      mockUserRepository.findOne.mockResolvedValue(null);
      mockUserRepository.create.mockReturnValue(user);
      mockUserRepository.save.mockResolvedValue(savedUser);

      const result = await service.createUser(email, role);

      expect(result).toEqual(savedUser);
      expect(mockUserRepository.findOne).toHaveBeenCalledWith({
        where: { email },
      });
      expect(mockUserRepository.create).toHaveBeenCalledWith({ email, role });
      expect(mockUserRepository.save).toHaveBeenCalledWith(user);
    });

    it('debería lanzar ConflictException si el email ya existe', async () => {
      const email = 'existinguser@example.com';
      const role = 'user';
      const existingUser = {
        id: 1,
        email,
        role: 'user',
        password: 'hashed',
      } as User;

      mockUserRepository.findOne.mockResolvedValue(existingUser);

      await expect(service.createUser(email, role)).rejects.toThrow(
        ConflictException,
      );
      expect(mockUserRepository.findOne).toHaveBeenCalledWith({
        where: { email },
      });
      expect(mockUserRepository.create).not.toHaveBeenCalled();
      expect(mockUserRepository.save).not.toHaveBeenCalled();
    });
  });

  describe('getAll', () => {
    it('debería retornar un arreglo de usuarios', async () => {
      const users = [
        { id: 1, email: 'user1@example.com', role: 'user' },
        {
          id: 2,
          email: 'user2@example.com',
          role: 'admin',
        },
      ] as User[];

      mockUserRepository.find.mockResolvedValue(users);

      const result = await service.getAll();

      expect(result).toEqual(users);
      expect(mockUserRepository.find).toHaveBeenCalled();
    });
  });

  describe('findByEmail', () => {
    it('debería retornar el usuario si existe', async () => {
      const email = 'user@example.com';
      const user = { id: 1, email, role: 'user' } as User;

      mockUserRepository.findOne.mockResolvedValue(user);

      const result = await service.findByEmail(email);

      expect(result).toEqual(user);
      expect(mockUserRepository.findOne).toHaveBeenCalledWith({
        where: { email },
      });
    });

    it('debería retornar undefined si el usuario no existe', async () => {
      const email = 'nonexistent@example.com';

      mockUserRepository.findOne.mockResolvedValue(undefined);

      const result = await service.findByEmail(email);

      expect(result).toBeUndefined();
      expect(mockUserRepository.findOne).toHaveBeenCalledWith({
        where: { email },
      });
    });
  });

  describe('getOne', () => {
    it('debería retornar el usuario si existe', async () => {
      const id = 1;
      const user = {
        id,
        email: 'user@example.com',
        role: 'user',
      } as User;

      mockUserRepository.findOne.mockResolvedValue(user);

      const result = await service.getOne(id);

      expect(result).toEqual(user);
      expect(mockUserRepository.findOne).toHaveBeenCalledWith({
        where: { id },
      });
    });

    it('debería lanzar NotFoundException si el usuario no existe', async () => {
      const id = 1;

      mockUserRepository.findOne.mockResolvedValue(null);

      await expect(service.getOne(id)).rejects.toThrow(NotFoundException);
      expect(mockUserRepository.findOne).toHaveBeenCalledWith({
        where: { id },
      });
    });
  });

  describe('delete', () => {
    it('debería eliminar el usuario si existe', async () => {
      const id = 1;
      mockUserRepository.delete.mockResolvedValue({ affected: 1 });

      await service.delete(id);

      expect(mockUserRepository.delete).toHaveBeenCalledWith(id);
    });

    it('debería lanzar NotFoundException si el usuario no existe', async () => {
      const id = 1;
      mockUserRepository.delete.mockResolvedValue({ affected: 0 });

      await expect(service.delete(id)).rejects.toThrow(NotFoundException);
      expect(mockUserRepository.delete).toHaveBeenCalledWith(id);
    });
  });

  describe('update', () => {
    it('debería actualizar y retornar el usuario', async () => {
      const id = 1;
      const data: Partial<User> = { role: 'admin' };
      const existingUser = {
        id,
        email: 'user@example.com',
        role: 'user',
        password: 'hashed',
      } as User;
      const updatedUser = { ...existingUser, ...data };

      mockUserRepository.findOne.mockResolvedValue(existingUser);
      mockUserRepository.save.mockResolvedValue(updatedUser);

      const result = await service.update(id, data);

      expect(result).toEqual(updatedUser);
      expect(mockUserRepository.findOne).toHaveBeenCalledWith({
        where: { id },
      });
      expect(mockUserRepository.save).toHaveBeenCalledWith(updatedUser);
    });

    it('debería lanzar NotFoundException si el usuario no existe', async () => {
      const id = 1;
      const data: Partial<User> = { role: 'admin' };

      mockUserRepository.findOne.mockResolvedValue(null);

      await expect(service.update(id, data)).rejects.toThrow(NotFoundException);
      expect(mockUserRepository.findOne).toHaveBeenCalledWith({
        where: { id },
      });
      expect(mockUserRepository.save).not.toHaveBeenCalled();
    });
  });
});
