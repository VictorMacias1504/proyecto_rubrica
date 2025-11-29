import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class Team {
  @PrimaryGeneratedColumn()
  @ApiProperty({ description: 'ID único del equipo', example: 1 })
  id: number;

  @Column()
  @ApiProperty({ description: 'Nombre del equipo', example: 'Mercedes-AMG Petronas' })
  name: string;

  @Column()
  @ApiProperty({ description: 'Base del equipo', example: 'Brackley, United Kingdom' })
  base: string;

  @Column()
  @ApiProperty({ description: 'Jefe del equipo', example: 'Toto Wolff' })
  team_chief: string;

  @Column({ default: 0 })
  @ApiProperty({ description: 'Campeonatos de constructores ganados', example: 8 })
  championships: number;

  @Column({ default: 0 })
  @ApiProperty({ description: 'Victorias en carreras', example: 116 })
  race_wins: number;

  @Column({ default: true })
  @ApiProperty({ description: 'Si el equipo está activo en la F1', example: true })
  active: boolean;

  @Column({ default: 1970 })
  @ApiProperty({ description: 'Año de fundación', example: 2010 })
  founded: number;

  @Column({ default: '' })
  @ApiProperty({ description: 'URL del logo del equipo', example: 'https://example.com/mercedes-logo.png', required: false })
  logo_url: string;
}