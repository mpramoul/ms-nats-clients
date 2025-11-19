import { Injectable } from '@nestjs/common';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import { Client } from './entities/client.entity';
import { RpcException } from '@nestjs/microservices';


@Injectable()
export class ClientsService {
  constructor(@InjectRepository(Client) private readonly clientRepository: Repository<Client>) {}

  async create(createClientDto: CreateClientDto) {
    const clientfullName = await this.clientRepository.findOne({where:{full_name: createClientDto.full_name}});
    if(clientfullName) {
      throw new RpcException({
        statusCode: 500,
        message: 'FullName Client already exists',
        errors: []
      })
    }
    const clientNroDoc = await this.clientRepository.findOne({where:{n_document: createClientDto.n_document}});
    if(clientNroDoc) {
      throw new RpcException({
        statusCode: 500,
        message: 'Nro document already exists',
        errors: []
      })
    }
    const client = await this.clientRepository.save(createClientDto);
    return {
      message: 'Client successfully registered',
      client: {
        id: client.id,
        name: client.name,
        surname: client.surname,
        fullname: client.full_name,
        type_document: client.type_document,
        nro_document: client.n_document,
      }
    };
  }

  async findAll(search: string) {

    const clients = await this.clientRepository.find({select:['id','name','surname','full_name','type_document','n_document','type_client'], where:{full_name: Like(`%${search}%`)}});
    return {clients: clients};
  }

  async findOne(client_id: number) {
    const client = await this.clientRepository.findOne({where:{id:client_id}, select:['id','name','surname','full_name','type_document','n_document','type_client']});
    if(!client) {
      throw new RpcException({
        statusCode:500,
        message: 'Client not found',
        errors: [],
      })
    }
    return {client: client};
  }

  async update(updateClientDto: UpdateClientDto) {
    const {client_id,_token,user, ...dataUpdate} = updateClientDto;
    const client = await this.clientRepository.findOne({where:{id:client_id}, select:['id','name','surname','full_name','type_document','n_document','type_client']})
    if(!client) {
      throw new RpcException({
        statusCode:500,
        message: 'Client not found',
        errors: [],
      })
    }
    const updateClient = await this.clientRepository.update(client_id, dataUpdate)
    return {client: client};
  }

  async remove(client_id: number) {
    const client = await this.clientRepository.findOne({where:{id: client_id}, select:['id','name','surname','full_name','type_document','n_document','type_client']});
    if(!client) {
      throw new RpcException({
        statusCode: 500,
        message: 'User not found',
        errors: [],
      });
    }
    const deleteClient = await this.clientRepository.softDelete(client_id);
    return {
      message:'Client Deleted',
      client: client,
    };
  }
}
