import { Body, Controller, Post, Req, UsePipes, ValidationPipe } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  @UsePipes(new ValidationPipe())
  async register(@Body() body: RegisterDto) {
    const { name, email, password } = body;
    return this.authService.register(name, email, password);
  }

  @Post('login')
  @UsePipes(new ValidationPipe())
  async login(@Body() body: LoginDto, @Req() req) {
    const { email, password } = body;
    const user = await this.authService.validateUser(email, password);
    if (!user) return { message: 'Invalid credentials' };

    return this.authService.login(user, req.session);
  }

  @Post('logout')
  async logout(@Req() req) {
    return this.authService.logout(req.session);
  }
}
