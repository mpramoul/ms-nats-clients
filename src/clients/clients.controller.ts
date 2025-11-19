import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors } from '@nestjs/common';
import { ClientsService } from './clients.service';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { AuthInterceptor } from 'src/config/auth.interceptor';

@Controller('clients')
@UseInterceptors(AuthInterceptor)
export class ClientsController {
  constructor(private readonly clientsService: ClientsService) {}

  @MessagePattern({cmd:'register_client'})
  create(@Payload() createClientDto: CreateClientDto) {
    return this.clientsService.create(createClientDto);
  }

  @MessagePattern({cmd:'find_clients'})
  findAll(@Payload() data: any) {
    return this.clientsService.findAll(data.search);
  }

  @MessagePattern({cmd:'find_client'})
  findOne(@Payload() data:any) {
    return this.clientsService.findOne(+data.client_id);
  }

  @MessagePattern({cmd:'update_client'})
  update(@Payload() updateClientDto: UpdateClientDto) {
    return this.clientsService.update(updateClientDto);
  }

  @MessagePattern({cmd:'delete_client'})
  remove(@Payload() data:any) {
    return this.clientsService.remove(+data.client_id);
  }
}
