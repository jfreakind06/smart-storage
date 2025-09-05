import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/user.entity';
import { SendOtpDto, VerifyOtpDto } from './dto/auth.dto';

@Injectable()
export class AuthService {
  private otpStorage = new Map<string, { otp: string; expiresAt: Date; attempts: number }>();

  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async sendOtp(sendOtpDto: SendOtpDto): Promise<{ message: string }> {
    const { email, phoneNumber } = sendOtpDto;

    if (!email && !phoneNumber) {
      throw new BadRequestException('Either email or phone number is required');
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const identifier = email || phoneNumber;

    // Store OTP with 5-minute expiration
    this.otpStorage.set(identifier, {
      otp,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000), // 5 minutes
      attempts: 0,
    });

    // TODO: In production, send actual SMS/Email here
    // For development, log the OTP
    console.log(`🔐 OTP for ${identifier}: ${otp}`);

    return { message: 'OTP sent successfully' };
  }

  async verifyOtp(verifyOtpDto: VerifyOtpDto): Promise<{ token: string; user: User }> {
    const { email, phoneNumber, otp } = verifyOtpDto;

    if (!email && !phoneNumber) {
      throw new BadRequestException('Either email or phone number is required');
    }

    const identifier = email || phoneNumber;
    const storedOtp = this.otpStorage.get(identifier);

    if (!storedOtp) {
      throw new UnauthorizedException('OTP not found or expired');
    }

    if (new Date() > storedOtp.expiresAt) {
      this.otpStorage.delete(identifier);
      throw new UnauthorizedException('OTP has expired');
    }

    if (storedOtp.attempts >= 3) {
      this.otpStorage.delete(identifier);
      throw new UnauthorizedException('Too many failed attempts');
    }

    if (storedOtp.otp !== otp) {
      storedOtp.attempts++;
      throw new UnauthorizedException('Invalid OTP');
    }

    // OTP is valid, clean up
    this.otpStorage.delete(identifier);

    // Find or create user
    let user = await this.userRepository.findOne({
      where: email ? { email } : { phone: phoneNumber },
    });

    if (!user) {
      // Create new user
      user = this.userRepository.create({
        email: email || null,
        phone: phoneNumber || null,
        name: email ? email.split('@')[0] : `User ${phoneNumber?.slice(-4)}`,
        role: 'customer',
      });
      user = await this.userRepository.save(user);
    }

    // Generate JWT token
    const payload = { sub: user.id, email: user.email, phone: user.phone };
    const token = this.jwtService.sign(payload);

    return { token, user };
  }

  async getProfile(userId: string): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new UnauthorizedException('User not found');
    }
    return user;
  }
}
