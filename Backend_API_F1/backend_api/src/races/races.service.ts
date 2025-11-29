import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Race } from './entities/race.entity';
import { CreateRaceDto } from './dto/create-race.dto';
import { Circuit } from '../circuits/entities/circuit.entity';

@Injectable()
export class RacesService {
  constructor(
    @InjectRepository(Race)
    private racesRepository: Repository<Race>,
    @InjectRepository(Circuit)
    private circuitsRepository: Repository<Circuit>,
  ) {}

  async findAll(): Promise<Race[]> {
    return this.racesRepository.find({ 
      relations: ['circuit'],
      order: { date: 'DESC' }
    });
  }

  async findOne(id: number): Promise<Race> {
    const race = await this.racesRepository.findOne({ 
      where: { id },
      relations: ['circuit']
    });
    
    if (!race) {
      throw new NotFoundException(`Race with ID ${id} not found`);
    }
    
    return race;
  }

  async create(createRaceDto: CreateRaceDto): Promise<Race> {
    // Verificar que el circuito existe
    const circuit = await this.circuitsRepository.findOne({ 
      where: { id: createRaceDto.circuit_id } 
    });
    
    if (!circuit) {
      throw new NotFoundException(`Circuit with ID ${createRaceDto.circuit_id} not found`);
    }

    const race = this.racesRepository.create({
      ...createRaceDto,
      circuit: circuit
    });
    
    return this.racesRepository.save(race);
  }

  async update(id: number, updateRaceDto: CreateRaceDto): Promise<Race> {
    // Primero verificar que la carrera existe
    const existingRace = await this.findOne(id);
    
    let circuit = existingRace.circuit;
    
    // Si se cambió el circuito, verificar que el nuevo existe
    if (updateRaceDto.circuit_id && updateRaceDto.circuit_id !== existingRace.circuit_id) {
      const newCircuit = await this.circuitsRepository.findOne({ 
        where: { id: updateRaceDto.circuit_id } 
      });
      
      if (!newCircuit) {
        throw new NotFoundException(`Circuit with ID ${updateRaceDto.circuit_id} not found`);
      }
      
      circuit = newCircuit; // ✅ Ahora circuit siempre tiene un valor válido
    }

    await this.racesRepository.update(id, {
      ...updateRaceDto,
      circuit: circuit
    });
    
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    // Verificar que la carrera existe antes de eliminar
    await this.findOne(id);
    
    await this.racesRepository.delete(id);
  }

  async findByYear(year: number): Promise<Race[]> {
    return this.racesRepository.find({
      where: { year },
      relations: ['circuit'],
      order: { round: 'ASC' }
    });
  }

  async findUpcoming(): Promise<Race[]> {
    const currentDate = new Date();
    return this.racesRepository.find({
      where: {
        date: new Date(currentDate.toISOString()),
        status: 'scheduled'
      },
      relations: ['circuit'],
      order: { date: 'ASC' }
    });
  }
}