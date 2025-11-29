import { ApiProperty } from '@nestjs/swagger';

export class CreateCircuitDto {
  @ApiProperty({ description: 'Nombre del circuito', example: 'Circuit de Monaco' })
  name: string;

  @ApiProperty({ description: 'Ubicación del circuito', example: 'Monte Carlo, Monaco' })
  location: string;

  @ApiProperty({ description: 'País donde se encuentra el circuito', example: 'Monaco' })
  country: string;

  @ApiProperty({ description: 'Longitud del circuito en km', example: 3.337 })
  length: number;

  @ApiProperty({ description: 'Número de vueltas en la carrera', example: 78 })
  laps: number;

  @ApiProperty({ description: 'Récord de vuelta del circuito', example: '1:12.909' })
  lap_record: string;

  @ApiProperty({ description: 'Piloto que tiene el récord de vuelta', example: 'Lewis Hamilton' })
  lap_record_holder: string;

  @ApiProperty({ description: 'Año en que se estableció el récord', example: 2021 })
  lap_record_year: number;

  @ApiProperty({ description: 'Primer año que albergó un Gran Premio', example: 1950, required: false })
  first_grand_prix?: number;

  @ApiProperty({ description: 'URL de la imagen del circuito', example: 'https://example.com/monaco-circuit.jpg', required: false })
  image_url?: string;

  @ApiProperty({ description: 'Si el circuito está activo en el calendario', example: true, required: false })
  active?: boolean;
}