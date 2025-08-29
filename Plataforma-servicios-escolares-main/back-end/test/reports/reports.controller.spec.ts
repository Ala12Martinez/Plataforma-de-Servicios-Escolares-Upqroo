/* eslint-disable @typescript-eslint/no-unused-vars */
import { Test, TestingModule } from '@nestjs/testing';
import { AuthGuard } from '../../src/users/guards/auth.guard';
import { RolesGuard } from '../../src/users/guards/roles.guard';
import { Reflector } from '@nestjs/core';
import { Roles } from '../../src/users/decorators/roles.decorator';
import { ExecutionContext, CallHandler } from '@nestjs/common';
import { Response } from 'express';
import { ReportController } from '../../src/reports/reports.controller';
import { ReportService } from '../../src/reports/reports.service';

describe('ReportController', () => {
  let controller: ReportController;
  let reportService: ReportService;

  const mockReportService = {
    generateStudentReport: jest.fn(),
  };

  const mockAuthGuard = {
    canActivate: jest.fn().mockReturnValue(true),
  };

  const mockRolesGuard = {
    canActivate: jest.fn().mockReturnValue(true),
  };

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      controllers: [ReportController],
      providers: [
        {
          provide: ReportService,
          useValue: mockReportService,
        },
        Reflector, // Necesario para los decoradores y guards
      ],
    })
      .overrideGuard(AuthGuard)
      .useValue(mockAuthGuard)
      .overrideGuard(RolesGuard)
      .useValue(mockRolesGuard)
      .compile();

    controller = moduleRef.get<ReportController>(ReportController);
    reportService = moduleRef.get<ReportService>(ReportService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('getStudentReport', () => {
    it('debería llamar a reportService.generateStudentReport con los parámetros correctos', async () => {
      const studentId = '12345';
      const mockResponse = {
        // Simulamos los métodos que se pueden usar en res
        send: jest.fn(),
        status: jest.fn().mockReturnThis(),
        set: jest.fn().mockReturnThis(),
      } as unknown as Response;

      mockReportService.generateStudentReport.mockResolvedValue(undefined);

      await controller.getStudentReport(studentId, mockResponse);

      expect(reportService.generateStudentReport).toHaveBeenCalledWith(
        studentId,
        mockResponse,
      );
    });
  });
});
