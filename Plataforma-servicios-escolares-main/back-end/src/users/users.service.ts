import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  // Implementación de findOrCreate
  async findOrCreate(email: string): Promise<User> {
    const user = await this.userRepository.findOne({ where: { email } });
    if (!user) {
      throw new NotFoundException(
        `El correo ${email} no está autorizado para acceder.`,
      );
    }
    return user;
  }

  async createUser(email: string, role: string): Promise<User> {
    // Verifica si ya existe un usuario con el mismo email
    const existingUser = await this.userRepository.findOne({
      where: { email },
    });
    if (existingUser) {
      throw new ConflictException('El email ya está en uso');
    }

    const user = this.userRepository.create({ email, role });
    return await this.userRepository.save(user);
  }

  // Obtener todos los usuarios
  async getAll(): Promise<User[]> {
    return await this.userRepository.find();
  }

  async findByEmail(email: string): Promise<User | undefined> {
    return await this.userRepository.findOne({ where: { email } });
  }

  // Obtener un usuario por ID
  async getOne(id: number): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`Usuario con ID ${id} no encontrado`);
    }
    return user;
  }

  // Eliminar un usuario por ID
  async delete(id: number): Promise<void> {
    const result = await this.userRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Usuario con ID ${id} no encontrado`);
    }
  }

  // Actualizar el rol o el email de un usuario
  async update(id: number, data: Partial<User>): Promise<User> {
    const user = await this.getOne(id); // Verifica que el usuario existe
    Object.assign(user, data); // Actualiza los campos enviados
    return await this.userRepository.save(user); // Guarda el usuario actualizado
  }
}
