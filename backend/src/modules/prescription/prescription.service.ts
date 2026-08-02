import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreatePrescriptionDto } from './dto/create-prescription.dto';
import * as crypto from 'crypto';

@Injectable()
export class PrescriptionService {
  constructor(private prisma: PrismaService) {}

  async create(doctorId: string, createPrescriptionDto: CreatePrescriptionDto) {
    const qrHash = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 30); // 30 days validity

    return this.prisma.prescription.create({
      data: {
        doctorId,
        patientId: createPrescriptionDto.patientId,
        qrHash,
        expiresAt,
        items: {
          create: createPrescriptionDto.items.map(item => ({
            innId: item.innId,
            dosage: item.dosage,
            totalQuantity: item.totalQuantity,
          })),
        },
      },
      include: { items: true },
    });
  }

  async findByQrHash(qrHash: string) {
    const prescription = await this.prisma.prescription.findUnique({
      where: { qrHash },
      include: {
        items: {
          include: { inn: true },
        },
        patient: {
          select: { id: true, email: true }
        },
        doctor: {
          select: { id: true, email: true }
        }
      },
    });

    if (!prescription) {
      throw new NotFoundException('Prescription not found or invalid QR');
    }

    return prescription;
  }
}
