import { Controller, Get, Post, Body, Param, Put, Delete, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { DriversService } from './drivers.service';
import { CreateDriverDto } from './dto/create-driver.dto';
import { Driver } from './entities/driver.entity';

@ApiTags('drivers')  // ← Agregar este decorador
@Controller('drivers')
export class DriversController {
  constructor(private readonly driversService: DriversService) {}

  @Get()
  @ApiOperation({ summary: 'Obtener todos los pilotos' })  // ← Documentación
  @ApiResponse({ status: 200, description: 'Lista de pilotos', type: [Driver] })
  findAll(): Promise<Driver[]> {
    return this.driversService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un piloto por ID' })
  @ApiParam({ name: 'id', type: Number, description: 'ID del piloto' })
  @ApiResponse({ status: 200, description: 'Piloto encontrado', type: Driver })
  @ApiResponse({ status: 404, description: 'Piloto no encontrado' })
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Driver> {
    return this.driversService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo piloto' })
  @ApiResponse({ status: 201, description: 'Piloto creado', type: Driver })
  create(@Body() createDriverDto: CreateDriverDto): Promise<Driver> {
    return this.driversService.create(createDriverDto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar un piloto' })
  @ApiParam({ name: 'id', type: Number, description: 'ID del piloto' })
  @ApiResponse({ status: 200, description: 'Piloto actualizado', type: Driver })
  @ApiResponse({ status: 404, description: 'Piloto no encontrado' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDriverDto: CreateDriverDto,
  ): Promise<Driver> {
    return this.driversService.update(id, updateDriverDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un piloto' })
  @ApiParam({ name: 'id', type: Number, description: 'ID del piloto' })
  @ApiResponse({ status: 200, description: 'Piloto eliminado' })
  @ApiResponse({ status: 404, description: 'Piloto no encontrado' })
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.driversService.remove(id);
  }
}