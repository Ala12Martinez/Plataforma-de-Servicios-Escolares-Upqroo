import { Controller, Get, Req, Res, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from './users.service';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Autenticación')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  @Get('google')
  @UseGuards(AuthGuard('google'))
  async googleAuth() {
    // Redirección a Google para autenticación
  }

  @Get('google/callback')
  @UseGuards(AuthGuard('google'))
  async googleAuthRedirect(@Req() req, @Res() res: import('express').Response) {
    try {
      const user = req.user;
      if (!user) {
        throw new Error('No se pudo obtener la información del usuario');
      }

      const payload = { email: user.email, role: user.role };
      const accessToken = this.jwtService.sign(payload);

      return res.redirect(
        `http://localhost:5173/dashboard?accessToken=${accessToken}`,
      );
    } catch (error) {
      console.error('Error en autenticación con Google:', error);

      return res.redirect(
        `http://localhost:5173/login?error=${encodeURIComponent(
          error.message,
        )}`,
      );
    }
  }
}
