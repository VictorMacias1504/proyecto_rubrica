import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Team } from './entities/team.entity';
import { CreateTeamDto } from './dto/create-team.dto';

@Injectable()
export class TeamsService {
  constructor(
    @InjectRepository(Team)
    private teamsRepository: Repository<Team>,
  ) {}

  async findAll(): Promise<Team[]> {
    return this.teamsRepository.find();
  }

  async findOne(id: number): Promise<Team> {
    const team = await this.teamsRepository.findOne({ where: { id } });
    
    if (!team) {
      throw new NotFoundException(`Team with ID ${id} not found`);
    }
    
    return team;
  }

  async create(createTeamDto: CreateTeamDto): Promise<Team> {
    const team = this.teamsRepository.create(createTeamDto);
    return this.teamsRepository.save(team);
  }

  async update(id: number, updateTeamDto: CreateTeamDto): Promise<Team> {
    // Primero verificar que el equipo existe
    await this.findOne(id);
    
    await this.teamsRepository.update(id, updateTeamDto);
    
    const updatedTeam = await this.teamsRepository.findOne({ where: { id } });
    
    if (!updatedTeam) {
      throw new NotFoundException(`Team with ID ${id} not found after update`);
    }
    
    return updatedTeam;
  }

  async remove(id: number): Promise<void> {
    // Verificar que el equipo existe antes de eliminar
    await this.findOne(id);
    
    await this.teamsRepository.delete(id);
  }
}