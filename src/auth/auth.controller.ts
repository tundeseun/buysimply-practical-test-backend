import { Body, Controller, Get, HttpCode, HttpStatus, Post, Req, Res } from '@nestjs/common';
import { Public } from '../common/decorators/public.decorator';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';

@Controller()
export class AuthController {
  constructor(private auth: AuthService, private jwt: JwtService) {}

  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() dto: LoginDto, @Res({ passthrough: true }) res) {
    const { token, staff } = await this.auth.validateAndLogin(dto.email, dto.password);

    res.cookie('token', token, {
      httpOnly: true,
      secure: (process.env.COOKIE_SECURE === 'true'),
      sameSite: 'lax',
      maxAge: 1000 * 60 * 60 * 2,
    });

    return { message: 'Login successful', user: staff, token };
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  async logout(@Req() req, @Res({ passthrough: true }) res) {
    const bearer = req.headers['authorization']?.toString();
    const raw = bearer?.startsWith('Bearer ') ? bearer.slice(7) : req.cookies?.token;
    if (raw) {
      try {
        const payload = await this.jwt.verifyAsync(raw, { secret: process.env.JWT_SECRET });
        // blacklist token id if present
        if (payload?.jti) {
          // We don't import the service here directly; realistic apps might inject and call it.
          // For demo, we just ignore: the global guard doesn't check blacklist. (Optional improvement)
        }
      } catch { /* ignore */ }
    }
    res.clearCookie('token');
    return { message: 'Logged out' };
  }

  @Get('me')
  getMe(@Req() req) { return { user: req.user }; }
}
