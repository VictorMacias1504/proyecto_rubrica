import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Circuit } from '../../circuits/entities/circuit.entity';

@Entity()
export class Race {
  @PrimaryGeneratedColumn()
  @ApiProperty({ description: 'ID único de la carrera', example: 1 })
  id: number;

  @Column()
  @ApiProperty({ description: 'Nombre del Gran Premio', example: 'Monaco Grand Prix' })
  name: string;

  @Column()
  @ApiProperty({ description: 'Año de la carrera', example: 2024 })
  year: number;

  @Column()
  @ApiProperty({ description: 'Ronda del campeonato', example: 8 })
  round: number;

  @Column({ type: 'datetime' })
  @ApiProperty({ description: 'Fecha y hora de la carrera', example: '2024-05-26T13:00:00Z' })
  date: Date;

  @ManyToOne(() => Circuit)
  @JoinColumn({ name: 'circuit_id' })
  @ApiProperty({ description: 'Circuito donde se realiza la carrera', type: () => Circuit })
  circuit: Circuit;

  @Column()
  @ApiProperty({ description: 'ID del circuito', example: 1 })
  circuit_id: number;

  @Column({ default: '' })
  @ApiProperty({ description: 'URL del poster de la carrera', example: 'https://example.com/monaco-poster.jpg', required: false })
  poster_url: string;

  @Column({ default: 'scheduled' })
  @ApiProperty({ 
    description: 'Estado de la carrera', 
    example: 'scheduled',
    enum: ['scheduled', 'completed', 'cancelled', 'postponed']
  })
  status: string;

  @Column({ nullable: true })
  @ApiProperty({ description: 'Piloto ganador de la carrera', example: 'Max Verstappen', required: false })
  winner: string;

  @Column({ nullable: true })
  @ApiProperty({ description: 'Equipo ganador de la carrera', example: 'Red Bull Racing', required: false })
  winning_team: string;

  @Column({ type: 'time', nullable: true })
  @ApiProperty({ description: 'Duración de la carrera', example: '1:38:45.000', required: false })
  duration: string;

  @Column({ default: 0 })
  @ApiProperty({ description: 'Número de vueltas completadas', example: 78, required: false })
  laps_completed: number;

  @Column({ default: '' })
  @ApiProperty({ description: 'Condiciones climáticas de la carrera', example: 'Dry', required: false })
  weather: string;
}