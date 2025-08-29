import { Column, Entity, OneToOne, PrimaryColumn } from 'typeorm';
import { Document } from '../../documents/entities/document.entity';
import { Extension } from 'src/extensions/entities/extensions.entity';

@Entity()
export class Student {
  @PrimaryColumn({ unique: true })
  school_id: string;

  @Column()
  name: string;

  @Column()
  Flastname: string;

  @Column()
  Slastname: string;

  @Column()
  gender: string;

  @Column()
  career: string;

  @Column()
  startPeriod: number;

  @Column({ type: 'boolean', default: false })
  status: boolean;

  @Column({ type: 'boolean', default: false, nullable: true })
  imms: boolean | null;

  @Column()
  correo: string;

  @OneToOne(() => Document, (document) => document.student)
  documento: Document;

  @OneToOne(() => Extension, (extension) => extension.student)
  extension: Extension;
}
