import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Box } from './box.entity';
import { CreateBoxDto, UpdateBoxStatusDto } from './dto/box.dto';
import { RealtimeGateway } from '../realtime/realtime.gateway';

@Injectable()
export class BoxesService {
  constructor(
    @InjectRepository(Box)
    private boxRepository: Repository<Box>,
    private realtimeGateway: RealtimeGateway,
  ) {}

  async createBox(userId: string, createBoxDto: CreateBoxDto): Promise<Box> {
    // Generate unique barcode
    const barcode = this.generateBarcode();

    const box = this.boxRepository.create({
      barcode,
      userId,
      items: createBoxDto.items,
      status: 'pending',
    });

    const savedBox = await this.boxRepository.save(box);

    // Emit real-time event for new box creation
    this.realtimeGateway.emitNewOrderNotification({
      id: savedBox.id,
      barcode: savedBox.barcode,
      userId: savedBox.userId,
      items: savedBox.items,
      status: savedBox.status,
      createdAt: savedBox.createdAt,
    });

    return savedBox;
  }

  async getBoxesByUser(userId: string): Promise<Box[]> {
    return this.boxRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async getBoxById(id: string, userId: string): Promise<Box> {
    const box = await this.boxRepository.findOne({
      where: { id, userId },
    });

    if (!box) {
      throw new NotFoundException('Box not found');
    }

    return box;
  }

  async updateBoxStatus(id: string, userId: string, updateBoxStatusDto: UpdateBoxStatusDto): Promise<Box> {
    const box = await this.getBoxById(id, userId);
    const oldStatus = box.status;
    box.status = updateBoxStatusDto.status;
    
    const updatedBox = await this.boxRepository.save(box);

    // Emit real-time event for status update
    this.realtimeGateway.emitOrderStatusUpdate(updatedBox.id, updatedBox.status, {
      barcode: updatedBox.barcode,
      userId: updatedBox.userId,
      oldStatus,
      updatedAt: new Date().toISOString(),
    });

    return updatedBox;
  }

  async getAllBoxes(): Promise<Box[]> {
    return this.boxRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  private generateBarcode(): string {
    const timestamp = Date.now().toString();
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `SS${timestamp.slice(-6)}${random}`;
  }
}