import { Controller, Get, Post, Body, Param, Put, Delete, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { CircuitsService } from './circuits.service';
import { CreateCircuitDto } from './dto/create-circuit.dto';
import { Circuit } from './entities/circuit.entity';

@ApiTags('circuits')
@Controller('circuits')
export class CircuitsController {
  constructor(private readonly circuitsService: CircuitsService) {}

  @Get()
  @ApiOperation({ summary: 'Obtener todos los circuitos' })
  @ApiResponse({ status: 200, description: 'Lista de circuitos', type: [Circuit] })
  findAll(): Promise<Circuit[]> {
    return this.circuitsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un circuito por ID' })
  @ApiParam({ name: 'id', type: Number, description: 'ID del circuito' })
  @ApiResponse({ status: 200, description: 'Circuito encontrado', type: Circuit })
  @ApiResponse({ status: 404, description: 'Circuito no encontrado' })
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Circuit> {
    return this.circuitsService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo circuito' })
  @ApiResponse({ status: 201, description: 'Circuito creado', type: Circuit })
  create(@Body() createCircuitDto: CreateCircuitDto): Promise<Circuit> {
    return this.circuitsService.create(createCircuitDto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar un circuito' })
  @ApiParam({ name: 'id', type: Number, description: 'ID del circuito' })
  @ApiResponse({ status: 200, description: 'Circuito actualizado', type: Circuit })
  @ApiResponse({ status: 404, description: 'Circuito no encontrado' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCircuitDto: CreateCircuitDto,
  ): Promise<Circuit> {
    return this.circuitsService.update(id, updateCircuitDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un circuito' })
  @ApiParam({ name: 'id', type: Number, description: 'ID del circuito' })
  @ApiResponse({ status: 200, description: 'Circuito eliminado' })
  @ApiResponse({ status: 404, description: 'Circuito no encontrado' })
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.circuitsService.remove(id);
  }
}