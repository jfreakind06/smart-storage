import { 
  Controller, 
  Get, 
  Post, 
  Patch, 
  Body, 
  Param, 
  UseGuards, 
  Request 
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { BoxesService } from './boxes.service';
import { CreateBoxDto, UpdateBoxStatusDto } from './dto/box.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('Boxes')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/boxes')
export class BoxesController {
  constructor(private boxesService: BoxesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new box' })
  async createBox(@Request() req, @Body() createBoxDto: CreateBoxDto) {
    return this.boxesService.createBox(req.user.sub, createBoxDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all boxes for authenticated user' })
  async getBoxes(@Request() req) {
    return this.boxesService.getBoxesByUser(req.user.sub);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a specific box by ID' })
  async getBox(@Request() req, @Param('id') id: string) {
    return this.boxesService.getBoxById(id, req.user.sub);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update box status' })
  async updateBoxStatus(
    @Request() req, 
    @Param('id') id: string, 
    @Body() updateBoxStatusDto: UpdateBoxStatusDto
  ) {
    return this.boxesService.updateBoxStatus(id, req.user.sub, updateBoxStatusDto);
  }
}