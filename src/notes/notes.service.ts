import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateNoteDto } from './dto/create-note.dto.js';
import { UpdateNoteDto } from './dto/update-note.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class NotesService {
  constructor(private prisma: PrismaService) {}

  async create(createNoteDto: CreateNoteDto) {
    const newNote = this.prisma.note.create({
      data: createNoteDto,
    });

    return newNote;
  }

  async findAll() {
    const dbNotes = this.prisma.note.findMany();

    return dbNotes;
  }

  async findOne(id: string) {
    const dbNote = await this.prisma.note.findUnique({
      where: { id },
    });

    if (!dbNote) {
      throw new HttpException('Note not found', HttpStatus.NOT_FOUND);
    }

    return dbNote;
  }

  async update(id: string, updateNoteDto: UpdateNoteDto) {
    const dbNote = await this.prisma.note.findUnique({
      where: { id },
    });

    if (!dbNote) {
      throw new HttpException('Note not found', HttpStatus.NOT_FOUND);
    }

    const updatedNote = await this.prisma.note.update({
      where: { id },
      data: updateNoteDto,
    });

    return updatedNote;
  }

  async remove(id: string) {
    const dbNote = await this.prisma.note.findUnique({
      where: { id },
    });

    if (!dbNote) {
      throw new HttpException('Note not found', HttpStatus.NOT_FOUND);
    }

    await this.prisma.note.delete({
      where: { id },
    });

    return null;
  }
}
