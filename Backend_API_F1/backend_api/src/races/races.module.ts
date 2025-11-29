import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RacesService } from './races.service';
import { RacesController } from './races.controller';
import { Race } from './entities/race.entity';
import { Circuit } from '../circuits/entities/circuit.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Race, Circuit]), // ← Importar ambas entidades
  ],
  controllers: [RacesController],
  providers: [RacesService],
})
export class RacesModule {}