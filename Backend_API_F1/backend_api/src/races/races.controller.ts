import { Controller, Get, Post, Body, Param, Put, Delete, ParseIntPipe, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { RacesService } from './races.service';
import { CreateRaceDto } from './dto/create-race.dto';
import { Race } from './entities/race.entity';

@ApiTags('races')
@Controller('races')
export class RacesController {
  constructor(private readonly racesService: RacesService) {}

  @Get()
  @ApiOperation({ summary: 'Obtener todas las carreras' })
  @ApiQuery({ name: 'year', required: false, description: 'Filtrar por año' })
  @ApiResponse({ status: 200, description: 'Lista de carreras', type: [Race] })
  findAll(@Query('year') year?: number): Promise<Race[]> {
    if (year) {
      return this.racesService.findByYear(year);
    }
    return this.racesService.findAll();
  }

  @Get('upcoming')
  @ApiOperation({ summary: 'Obtener carreras próximas' })
  @ApiResponse({ status: 200, description: 'Lista de carreras próximas', type: [Race] })
  findUpcoming(): Promise<Race[]> {
    return this.racesService.findUpcoming();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una carrera por ID' })
  @ApiParam({ name: 'id', type: Number, description: 'ID de la carrera' })
  @ApiResponse({ status: 200, description: 'Carrera encontrada', type: Race })
  @ApiResponse({ status: 404, description: 'Carrera no encontrada' })
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Race> {
    return this.racesService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Crear una nueva carrera' })
  @ApiResponse({ status: 201, description: 'Carrera creada', type: Race })
  create(@Body() createRaceDto: CreateRaceDto): Promise<Race> {
    return this.racesService.create(createRaceDto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar una carrera' })
  @ApiParam({ name: 'id', type: Number, description: 'ID de la carrera' })
  @ApiResponse({ status: 200, description: 'Carrera actualizada', type: Race })
  @ApiResponse({ status: 404, description: 'Carrera no encontrada' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateRaceDto: CreateRaceDto,
  ): Promise<Race> {
    return this.racesService.update(id, updateRaceDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una carrera' })
  @ApiParam({ name: 'id', type: Number, description: 'ID de la carrera' })
  @ApiResponse({ status: 200, description: 'Carrera eliminada' })
  @ApiResponse({ status: 404, description: 'Carrera no encontrada' })
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.racesService.remove(id);
  }
}