import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { NotesService } from './notes.service';
import { CreateNoteDto, UpdateNoteDto } from './note.dto';

@UseGuards(JwtAuthGuard)
@Controller('notes')
export class NotesController {
  constructor(private notes: NotesService) {}

  @Get()
  findAll(@Request() req) {
    return this.notes.findAll(req.user.userId);
  }

  @Post()
  create(@Request() req, @Body() dto: CreateNoteDto) {
    return this.notes.create(req.user.userId, dto);
  }

  @Put(':id')
  update(@Request() req, @Param('id', ParseIntPipe) id: number, @Body() dto: UpdateNoteDto) {
    return this.notes.update(req.user.userId, id, dto);
  }

  @Delete(':id')
  remove(@Request() req, @Param('id', ParseIntPipe) id: number) {
    return this.notes.remove(req.user.userId, id);
  }
}
