import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Note } from './note.entity';
import { CreateNoteDto, UpdateNoteDto } from './note.dto';

@Injectable()
export class NotesService {
  constructor(@InjectRepository(Note) private notes: Repository<Note>) {}

  findAll(userId: number) {
    return this.notes.find({ where: { userId }, order: { id: 'DESC' } });
  }

  create(userId: number, dto: CreateNoteDto) {
    return this.notes.save(this.notes.create({ ...dto, userId }));
  }

  async update(userId: number, id: number, dto: UpdateNoteDto) {
    const note = await this.notes.findOne({ where: { id, userId } });
    if (!note) throw new NotFoundException('Catatan tidak ditemukan');
    return this.notes.save({ ...note, ...dto });
  }

  async remove(userId: number, id: number) {
    const note = await this.notes.findOne({ where: { id, userId } });
    if (!note) throw new NotFoundException('Catatan tidak ditemukan');
    await this.notes.remove(note);
    return { deleted: true };
  }
}
