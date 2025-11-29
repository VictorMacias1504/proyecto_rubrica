import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class Circuit {
  @PrimaryGeneratedColumn()
  @ApiProperty({ description: 'ID único del circuito', example: 1 })
  id: number;

  @Column()
  @ApiProperty({ description: 'Nombre del circuito', example: 'Circuit de Monaco' })
  name: string;

  @Column()
  @ApiProperty({ description: 'Ubicación del circuito', example: 'Monte Carlo, Monaco' })
  location: string;

  @Column()
  @ApiProperty({ description: 'País donde se encuentra el circuito', example: 'Monaco' })
  country: string;

  @Column('decimal', { precision: 5, scale: 3 })
  @ApiProperty({ description: 'Longitud del circuito en km', example: 3.337 })
  length: number;

  @Column()
  @ApiProperty({ description: 'Número de vueltas en la carrera', example: 78 })
  laps: number;

  @Column()
  @ApiProperty({ description: 'Récord de vuelta del circuito', example: '1:12.909' })
  lap_record: string;

  @Column()
  @ApiProperty({ description: 'Piloto que tiene el récord de vuelta', example: 'Lewis Hamilton' })
  lap_record_holder: string;

  @Column()
  @ApiProperty({ description: 'Año en que se estableció el récord', example: 2021 })
  lap_record_year: number;

  @Column({ default: 1950 })
  @ApiProperty({ description: 'Primer año que albergó un Gran Premio', example: 1950 })
  first_grand_prix: number;

  @Column({ default: '' })
  @ApiProperty({ description: 'URL de la imagen del circuito', example: 'https://example.com/monaco-circuit.jpg', required: false })
  image_url: string;

  @Column({ default: true })
  @ApiProperty({ description: 'Si el circuito está activo en el calendario', example: true })
  active: boolean;
}