import { ApiProperty } from '@nestjs/swagger';

export class CreateRaceDto {
  @ApiProperty({ description: 'Nombre del Gran Premio', example: 'Monaco Grand Prix' })
  name: string;

  @ApiProperty({ description: 'Año de la carrera', example: 2024 })
  year: number;

  @ApiProperty({ description: 'Ronda del campeonato', example: 8 })
  round: number;

  @ApiProperty({ description: 'Fecha y hora de la carrera', example: '2024-05-26T13:00:00Z' })
  date: Date;

  @ApiProperty({ description: 'ID del circuito', example: 1 })
  circuit_id: number;

  @ApiProperty({ description: 'URL del poster de la carrera', example: 'https://example.com/monaco-poster.jpg', required: false })
  poster_url?: string;

  @ApiProperty({ 
    description: 'Estado de la carrera', 
    example: 'scheduled',
    enum: ['scheduled', 'completed', 'cancelled', 'postponed'],
    required: false 
  })
  status?: string;

  @ApiProperty({ description: 'Piloto ganador de la carrera', example: 'Max Verstappen', required: false })
  winner?: string;

  @ApiProperty({ description: 'Equipo ganador de la carrera', example: 'Red Bull Racing', required: false })
  winning_team?: string;

  @ApiProperty({ description: 'Duración de la carrera', example: '1:38:45.000', required: false })
  duration?: string;

  @ApiProperty({ description: 'Número de vueltas completadas', example: 78, required: false })
  laps_completed?: number;

  @ApiProperty({ description: 'Condiciones climáticas de la carrera', example: 'Dry', required: false })
  weather?: string;
}