import { ApiProperty } from '@nestjs/swagger';

export class CreateDriverDto {
  @ApiProperty({ description: 'Nombre completo del piloto', example: 'Lewis Hamilton' })
  name: string;

  @ApiProperty({ description: 'Equipo actual', example: 'Mercedes' })
  team: string;

  @ApiProperty({ description: 'País de origen', example: 'United Kingdom' })
  country: string;

  @ApiProperty({ description: 'Número de campeonatos mundiales', example: 7, required: false })
  championships?: number;

  @ApiProperty({ description: 'Número de victorias en carreras', example: 103, required: false })
  race_wins?: number;
}