import { ApiProperty } from '@nestjs/swagger';

export class CreateTeamDto {
  @ApiProperty({ description: 'Nombre del equipo', example: 'Mercedes-AMG Petronas' })
  name: string;

  @ApiProperty({ description: 'Base del equipo', example: 'Brackley, United Kingdom' })
  base: string;

  @ApiProperty({ description: 'Jefe del equipo', example: 'Toto Wolff' })
  team_chief: string;

  @ApiProperty({ description: 'Campeonatos de constructores ganados', example: 8, required: false })
  championships?: number;

  @ApiProperty({ description: 'Victorias en carreras', example: 116, required: false })
  race_wins?: number;

  @ApiProperty({ description: 'Si el equipo está activo en la F1', example: true, required: false })
  active?: boolean;

  @ApiProperty({ description: 'Año de fundación', example: 2010, required: false })
  founded?: number;

  @ApiProperty({ description: 'URL del logo del equipo', example: 'https://example.com/mercedes-logo.png', required: false })
  logo_url?: string;
}