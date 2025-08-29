import { DocumentStatus } from 'src/common/enum/status.enum';
import { Student } from 'src/students/entities/student.entity';
import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
@Entity()
export class Document {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  actNac: string;

  @Column({ nullable: true })
  bachilleratoCert: string;

  @Column({ nullable: true })
  constanciaDerechosIMSS: string;

  @Column({ nullable: true })
  curp: string;

  @Column({ nullable: true })
  compDomicilio: string;

  @Column({ nullable: true })
  pagoInscripcion: string;

  @Column({ nullable: true })
  pagoPrope: string;

  @Column({ nullable: true })
  foto: string;

  @Column({ nullable: true })
  registroInscripcion: string;

  @Column({
    type: 'enum',
    enum: DocumentStatus,
    default: DocumentStatus.PENDING,
  })
  status: DocumentStatus;

  @OneToOne(() => Student, (student) => student.documento)
  @JoinColumn({ name: 'student_id' })
  student: Student;
}
