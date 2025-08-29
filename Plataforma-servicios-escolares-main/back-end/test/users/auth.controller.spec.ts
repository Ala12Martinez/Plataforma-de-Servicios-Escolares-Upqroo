/* eslint-disable @typescript-eslint/no-unused-vars */
import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { AuthGuard } from '@nestjs/passport';
import { ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthController } from '../../src/users/auth.controller';
import { UsersService } from '../../src/users/users.service';

describe('AuthController', () => {
  let controller: AuthController;
  let usersService: UsersService;
  let jwtService: JwtService;

  // Mocks
  const mockUsersService = {
    // Métodos que necesites simular
  };

  const mockJwtService = {
    sign: jest.fn(),
  };

  // Mock del AuthGuard
  class MockAuthGuard {
    canActivate(ctx: ExecutionContext) {
      return true;
    }
  }

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: UsersService,
          useValue: mockUsersService,
        },
        {
          provide: JwtService,
          useValue: mockJwtService,
        },
      ],
    })
      .overrideGuard(AuthGuard('google'))
      .useClass(MockAuthGuard)
      .compile();

    controller = module.get<AuthController>(AuthController);
    usersService = module.get<UsersService>(UsersService);
    jwtService = module.get<JwtService>(JwtService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('googleAuth', () => {
    it('debería estar definido', async () => {
      expect(controller.googleAuth).toBeDefined();
    });

    it('debería simplemente permitir el guard y no hacer nada más', async () => {
      const result = await controller.googleAuth();
      expect(result).toBeUndefined();
    });
  });

  describe('googleAuthRedirect', () => {
    it('debería redirigir al dashboard con el token cuando el usuario está autenticado', async () => {
      const req = {
        user: {
          email: 'test@example.com',
          role: 'user',
        },
      };

      const res = {
        redirect: jest.fn(),
      };

      const accessToken = 'mockedAccessToken';
      mockJwtService.sign.mockReturnValue(accessToken);

      await controller.googleAuthRedirect(req as any, res as any);

      expect(mockJwtService.sign).toHaveBeenCalledWith({
        email: req.user.email,
        role: req.user.role,
      });

      expect(res.redirect).toHaveBeenCalledWith(
        `http://localhost:5173/dashboard?accessToken=${accessToken}`,
      );
    });

    it('debería redirigir al login con un error si no se puede obtener la información del usuario', async () => {
      const req = {
        user: null,
      };

      const res = {
        redirect: jest.fn(),
      };

      const consoleErrorSpy = jest
        .spyOn(console, 'error')
        .mockImplementation(() => {});

      await controller.googleAuthRedirect(req as any, res as any);

      expect(consoleErrorSpy).toHaveBeenCalledWith(
        'Error en autenticación con Google:',
        expect.any(Error),
      );

      expect(res.redirect).toHaveBeenCalledWith(
        expect.stringContaining('http://localhost:5173/login?error='),
      );

      consoleErrorSpy.mockRestore();
    });
  });
});
