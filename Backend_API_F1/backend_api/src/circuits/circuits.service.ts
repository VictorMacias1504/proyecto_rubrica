import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Circuit } from './entities/circuit.entity';
import { CreateCircuitDto } from './dto/create-circuit.dto';

@Injectable()
export class CircuitsService {
  constructor(
    @InjectRepository(Circuit)
    private circuitsRepository: Repository<Circuit>,
  ) {}

  async findAll(): Promise<Circuit[]> {
    return this.circuitsRepository.find();
  }

  async findOne(id: number): Promise<Circuit> {
    const circuit = await this.circuitsRepository.findOne({ where: { id } });
    
    if (!circuit) {
      throw new NotFoundException(`Circuit with ID ${id} not found`);
    }
    
    return circuit;
  }

  async create(createCircuitDto: CreateCircuitDto): Promise<Circuit> {
    const circuit = this.circuitsRepository.create(createCircuitDto);
    return this.circuitsRepository.save(circuit);
  }

  async update(id: number, updateCircuitDto: CreateCircuitDto): Promise<Circuit> {
    // Primero verificar que el circuito existe
    await this.findOne(id);
    
    await this.circuitsRepository.update(id, updateCircuitDto);
    
    const updatedCircuit = await this.circuitsRepository.findOne({ where: { id } });
    
    if (!updatedCircuit) {
      throw new NotFoundException(`Circuit with ID ${id} not found after update`);
    }
    
    return updatedCircuit;
  }

  async remove(id: number): Promise<void> {
    // Verificar que el circuito existe antes de eliminar
    await this.findOne(id);
    
    await this.circuitsRepository.delete(id);
  }
}