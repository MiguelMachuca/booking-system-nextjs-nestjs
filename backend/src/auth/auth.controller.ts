import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('login')
    @HttpCode(HttpStatus.OK)
    async login(@Body() signInDto: Record<string, any>) {
        // In a real app, use DTOs
        const user = await this.authService.validateUser(signInDto.email, signInDto.password);
        if (!user) {
            throw new Error('Invalid credentials'); // Or UnauthorizedException
        }
        return this.authService.login(user);
    }

    @Post('register')
    async register(@Body() createUserDto: Record<string, any>) {
        return this.authService.register({
            email: createUserDto.email,
            password: createUserDto.password,
            name: createUserDto.name
        });
    }
}
