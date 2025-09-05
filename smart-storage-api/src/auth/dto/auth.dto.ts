import { IsOptional, IsEmail, IsString, Length, Matches } from 'class-validator';

export class SendOtpDto {
  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  @Matches(/^\+971[0-9]{8,9}$/, { message: 'Phone number must be a valid UAE number (+971xxxxxxxx)' })
  phoneNumber?: string;
}

export class VerifyOtpDto {
  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  @Matches(/^\+971[0-9]{8,9}$/, { message: 'Phone number must be a valid UAE number (+971xxxxxxxx)' })
  phoneNumber?: string;

  @IsString()
  @Length(6, 6, { message: 'OTP must be exactly 6 digits' })
  @Matches(/^[0-9]{6}$/, { message: 'OTP must contain only numbers' })
  otp: string;
}