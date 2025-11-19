import { Module } from '@nestjs/common';
import { ClientsService } from './clients.service';
import { ClientsController } from './clients.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Client } from './entities/client.entity';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [TypeOrmModule.forFeature([Client]),
            JwtModule.register({
              global: true,
              secret: process.env.JWT_SERVICE ?? 'skidls',
              signOptions: {expiresIn: '1d'},
            })
  ],
  controllers: [ClientsController],
  providers: [ClientsService],
})
export class ClientsModule {}
