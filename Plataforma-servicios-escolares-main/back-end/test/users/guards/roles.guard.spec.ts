import { Reflector } from '@nestjs/core';
import { ExecutionContext } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { RolesGuard } from '../../../src/users/guards/roles.guard';

describe('RolesGuard', () => {
  let guard: RolesGuard;
  let reflector: Reflector;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RolesGuard,
        {
          provide: Reflector,
          useValue: {
            get: jest.fn(),
          },
        },
      ],
    }).compile();

    guard = module.get<RolesGuard>(RolesGuard);
    reflector = module.get<Reflector>(Reflector);
  });

  const createMockExecutionContext = (options: {
    handlerRoles?: string[];
    userRole?: string;
  }): ExecutionContext => {
    const { handlerRoles, userRole } = options;

    const mockRequest = {
      user: userRole ? { role: userRole } : undefined,
    };

    const mockContext = {
      switchToHttp: () => ({
        getRequest: () => mockRequest,
      }),
      getHandler: jest.fn(),
    } as unknown as ExecutionContext;

    // Mock de reflector.get para retornar los roles del manejador
    (reflector.get as jest.Mock).mockReturnValue(handlerRoles);

    return mockContext;
  };

  describe('canActivate', () => {
    it('debería retornar true si no hay roles definidos en el manejador', () => {
      const context = createMockExecutionContext({});

      const result = guard.canActivate(context);

      expect(result).toBe(true);
      expect(reflector.get).toHaveBeenCalledWith('roles', context.getHandler());
    });

    it('debería retornar true si el usuario tiene un rol incluido en los roles requeridos', () => {
      const context = createMockExecutionContext({
        handlerRoles: ['admin', 'user'],
        userRole: 'admin',
      });

      const result = guard.canActivate(context);

      expect(result).toBe(true);
      expect(reflector.get).toHaveBeenCalledWith('roles', context.getHandler());
    });

    it('debería retornar false si el usuario no tiene un rol incluido en los roles requeridos', () => {
      const context = createMockExecutionContext({
        handlerRoles: ['admin', 'user'],
        userRole: 'guest',
      });

      const result = guard.canActivate(context);

      expect(result).toBe(false);
      expect(reflector.get).toHaveBeenCalledWith('roles', context.getHandler());
    });

    it('debería manejar correctamente cuando roles es undefined', () => {
      const context = createMockExecutionContext({
        handlerRoles: undefined,
        userRole: 'admin',
      });

      const result = guard.canActivate(context);

      expect(result).toBe(true);
      expect(reflector.get).toHaveBeenCalledWith('roles', context.getHandler());
    });
  });
});
