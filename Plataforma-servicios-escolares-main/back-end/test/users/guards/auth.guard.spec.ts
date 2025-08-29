/* eslint-disable @typescript-eslint/no-unused-vars */
import { JwtService } from '@nestjs/jwt';
import {
  ExecutionContext,
  UnauthorizedException,
  HttpException,
} from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { Request } from 'express';
import { AuthGuard } from '../../../src/users/guards/auth.guard';

describe('AuthGuard', () => {
  let guard: AuthGuard;
  let jwtService: JwtService;

  const mockJwtService = {
    verify: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthGuard,
        {
          provide: JwtService,
          useValue: mockJwtService,
        },
      ],
    }).compile();

    guard = module.get<AuthGuard>(AuthGuard);
    jwtService = module.get<JwtService>(JwtService);

    jest.clearAllMocks();
  });

  const createMockExecutionContext = (
    headers: Record<string, string>,
  ): ExecutionContext => {
    const mockRequest = {
      headers,
    } as unknown as Request;

    const mockContext = {
      switchToHttp: () => ({
        getRequest: () => mockRequest,
      }),
    } as unknown as ExecutionContext;

    return mockContext;
  };

  describe('canActivate', () => {
    it('debería lanzar UnauthorizedException si no hay encabezado de autorización', () => {
      const context = createMockExecutionContext({});

      expect(() => guard.canActivate(context)).toThrow(UnauthorizedException);
      expect(() => guard.canActivate(context)).toThrow(
        'Authorization header missing or incorrectly formatted',
      );
    });

    it('debería lanzar UnauthorizedException si el encabezado no comienza con "Bearer "', () => {
      const context = createMockExecutionContext({
        authorization: 'InvalidTokenFormat',
      });

      expect(() => guard.canActivate(context)).toThrow(UnauthorizedException);
      expect(() => guard.canActivate(context)).toThrow(
        'Authorization header missing or incorrectly formatted',
      );
    });

    it('debería lanzar UnauthorizedException si no hay token después de "Bearer "', () => {
      const context = createMockExecutionContext({
        authorization: 'Bearer ',
      });

      expect(() => guard.canActivate(context)).toThrow(UnauthorizedException);
      expect(() => guard.canActivate(context)).toThrow(
        'Token missing after Bearer prefix',
      );
    });

    it('debería lanzar UnauthorizedException si el token es inválido', () => {
      const context = createMockExecutionContext({
        authorization: 'Bearer invalidtoken',
      });

      mockJwtService.verify.mockImplementation(() => {
        throw new Error('Token verification failed');
      });

      expect(() => guard.canActivate(context)).toThrow(UnauthorizedException);
      expect(() => guard.canActivate(context)).toThrow(
        'Invalid or expired token',
      );
      expect(mockJwtService.verify).toHaveBeenCalledWith('invalidtoken');
    });

    it('debería permitir el acceso si el token es válido', () => {
      const context = createMockExecutionContext({
        authorization: 'Bearer validtoken',
      });

      const mockPayload = { userId: 1, username: 'testuser' };
      mockJwtService.verify.mockReturnValue(mockPayload);

      const result = guard.canActivate(context);

      expect(result).toBe(true);
      expect(mockJwtService.verify).toHaveBeenCalledWith('validtoken');

      // Verificar que el usuario se haya agregado a la solicitud
      const request = context.switchToHttp().getRequest<Request>();
      expect(request.user).toEqual(mockPayload);
    });
  });
});
