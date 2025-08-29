import { Injectable, NotFoundException } from '@nestjs/common';
import * as PDFDocument from 'pdfkit';
import { StudentsService } from '../students/students.service';
import * as fs from 'fs';
import * as path from 'path'; // Importar path para manejar rutas
import { formatPeriod } from '../utils/formatPeriod';

@Injectable()
export class ReportService {
  constructor(private readonly studentsService: StudentsService) {}

  async generateStudentReport(studentId: string, res: any): Promise<void> {
    const student = await this.studentsService.findOne(studentId);
    if (!student) {
      throw new NotFoundException(
        `Estudiante con id ${studentId} no encontrado`,
      );
    }

    const doc = new PDFDocument({ margin: 40 });

    // Define la ruta completa al logo
    const logoPath = path.resolve(__dirname, '../../assets/upqroo-logo.svg');
    if (fs.existsSync(logoPath)) {
      // Ajusta el tamaño y la posición de la imagen en el PDF
      doc.image(logoPath, doc.page.width - 100, 10, { width: 70 });
    } else {
      console.error('Logo no encontrado en la ruta:', logoPath);
    }

    // Encabezado del reporte
    doc
      .fontSize(20)
      .fillColor('#000000')
      .text('Reporte del Alumno', { align: 'center' })
      .moveDown(1);

    // Sección de Información del Estudiante
    doc
      .fontSize(14)
      .fillColor('black')
      .text('Información del Estudiante', { underline: true });
    doc.moveDown(0.5);

    const studentInfo = [
      {
        label: 'Nombre:',
        value: ` ${student.name} ${student.Flastname} ${student.Slastname}`,
      },
      { label: 'Matrícula:', value: student.school_id },
      { label: 'Carrera:', value: student.career },
      { label: 'Correo:', value: student.correo || 'N/A' },
      {
        label: 'Género:',
        value: student.gender === 'F' ? 'Femenino' : 'Masculino',
      },
      { label: 'Periodo de inicio:', value: formatPeriod(student.startPeriod) },
      { label: 'Estado:', value: student.status ? 'Activo' : 'Inactivo' },
      { label: 'IMMS:', value: student.imms ? 'Sí' : 'No' },
    ];

    studentInfo.forEach((info) => {
      doc
        .fontSize(12)
        .text(`${info.label} `, { continued: true, width: 300 })
        .fillColor('gray');
      doc.text(info.value).fillColor('black');
    });
    doc.moveDown();

    // Sección de Documentos
    doc
      .fontSize(14)
      .fillColor('black')
      .text('Documentos', { underline: true })
      .moveDown(0.5);
    doc.fontSize(12);

    const requiredDocuments = [
      { key: 'actNac', name: 'Acta de Nacimiento' },
      { key: 'bachilleratoCert', name: 'Certificado de Bachillerato' },
      { key: 'constanciaDerechosIMSS', name: 'Constancia de Derechos IMSS' },
      { key: 'curp', name: 'CURP' },
      { key: 'compDomicilio', name: 'Comprobante de Domicilio' },
      { key: 'pagoInscripcion', name: 'Pago de Inscripción' },
      { key: 'pagoPrope', name: 'Pago de Propedéutico' },
      { key: 'foto', name: 'Fotografía' },
      { key: 'registroInscripcion', name: 'Registro de Inscripción' },
    ];

    requiredDocuments.forEach((docItem) => {
      const isAvailable = student.documento && student.documento[docItem.key];
      const statusIcon = isAvailable ? '[SI]' : '[NO]';
      const color = isAvailable ? 'green' : 'red';

      doc.fillColor(color).text(`${statusIcon} ${docItem.name}`);
    });

    doc.moveDown();

    // Pie de página con opacidad ajustada
    doc.save(); // Guardar el estado actual del documento
    doc.fillColor('black', 0.5); // Cambiar opacidad a 0.5 para el texto
    doc.fontSize(10).text('Este reporte fue generado automáticamente.', {
      align: 'center',
    });
    doc.restore(); // Restaurar el estado del documento para futuras operaciones

    doc.end();
    res.setHeader(
      'Content-Disposition',
      `attachment; filename=reporte-${studentId}.pdf`,
    );
    res.setHeader('Content-Type', 'application/pdf');

    doc.pipe(res);
  }
}
