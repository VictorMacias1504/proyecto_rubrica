import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Driver } from './entities/driver.entity';
import { CreateDriverDto } from './dto/create-driver.dto';

@Injectable()
export class DriversService {
  constructor(
    @InjectRepository(Driver)
    private driversRepository: Repository<Driver>,
  ) {}

  async findAll(): Promise<Driver[]> {
    return this.driversRepository.find();
  }

  async findOne(id: number): Promise<Driver> {
    const driver = await this.driversRepository.findOne({ where: { id } });
    
    if (!driver) {
      throw new NotFoundException(`Driver with ID ${id} not found`);
    }
    
    return driver;
  }

  async create(createDriverDto: CreateDriverDto): Promise<Driver> {
    const driver = this.driversRepository.create(createDriverDto);
    return this.driversRepository.save(driver);
  }

  async update(id: number, updateDriverDto: CreateDriverDto): Promise<Driver> {
    // Primero verificar que el driver existe
    await this.findOne(id); 
    
    await this.driversRepository.update(id, updateDriverDto);
    
    const updatedDriver = await this.driversRepository.findOne({ where: { id } });
    
    if (!updatedDriver) {
      throw new NotFoundException(`Driver with ID ${id} not found after update`);
    }
    
    return updatedDriver;
  }

  async remove(id: number): Promise<void> {
    // Verificar que el driver existe antes de eliminar
    await this.findOne(id); 
    
    await this.driversRepository.delete(id);
  }
}