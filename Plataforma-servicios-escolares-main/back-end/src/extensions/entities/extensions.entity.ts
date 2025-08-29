import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Student } from 'src/students/entities/student.entity';
import { ExtensionStatus } from 'src/common/enum/status.enum';

@Entity()
export class Extension {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  expirationDate: Date;

  @Column()
  documentUrl: string;

  @Column({
    type: 'enum',
    enum: ExtensionStatus,
    default: ExtensionStatus.ACTIVE,
  })
  status: ExtensionStatus;

  @OneToOne(() => Student, (student) => student.extension)
  @JoinColumn({ name: 'student_id' })
  student: Student;
}
