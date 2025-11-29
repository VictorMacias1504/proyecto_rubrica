import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class Driver {
  @PrimaryGeneratedColumn()
  @ApiProperty({ description: 'ID único del piloto' })
  id: number;

  @Column()
  @ApiProperty({ description: 'Nombre completo del piloto', example: 'Lewis Hamilton' })
  name: string;

  @Column()
  @ApiProperty({ description: 'Equipo actual', example: 'Mercedes' })
  team: string;

  @Column()
  @ApiProperty({ description: 'País de origen', example: 'United Kingdom' })
  country: string;

  @Column({ default: 0 })
  @ApiProperty({ description: 'Número de campeonatos mundiales', example: 7 })
  championships: number;

  @Column({ default: 0 })
  @ApiProperty({ description: 'Número de victorias en carreras', example: 103 })
  race_wins: number;
}