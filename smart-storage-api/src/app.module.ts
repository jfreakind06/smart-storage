import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PassportModule } from '@nestjs/passport';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { BoxesModule } from './boxes/boxes.module';
import { RealtimeModule } from './realtime/realtime.module';
import { User } from './users/user.entity';
import { Box } from './boxes/box.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PassportModule,
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'smartstorage.db',
      entities: [User, Box],
      synchronize: true,
      logging: false,
    }),
    AuthModule,
    BoxesModule,
    RealtimeModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
