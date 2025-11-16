import {
  Body,
  Controller,
  Delete,
  Get,
  Headers,
  Param,
  Post,
  Put,
  Query,
  ParseIntPipe,
  NotFoundException,
} from '@nestjs/common';
import { User } from './user.model';
import { CreateUserDto } from './create-user.dto';

@Controller('users')
export class UsersController {
  // tableau en mémoire
  users: User[] = [
    { id: 1, username: 'Mohamed', email: 'mohamed@esprit.tn', status: 'active' },
    { id: 2, username: 'Sarra', email: 'sarra@esprit.tn', status: 'inactive' },
    { id: 3, username: 'Ali', email: 'ali@esprit.tn', status: 'inactive' },
    { id: 4, username: 'Eya', email: 'eya@esprit.tn', status: 'active' },
  ];

  // 1) GET all users (+ filtrage via ?status=active)
  @Get()
  getAllUsers(@Query('status') status?: string) {
    if (status) {
      return this.users.filter((u) => u.status === status);
    }
    return this.users;
  }

  // 2) GET user by id
  @Get(':id')
  getUserById(@Param('id', ParseIntPipe) id: number) {
    const user = this.users.find((u) => u.id === id);
    if (!user) throw new NotFoundException(`Utilisateur avec id ${id} introuvable`);
    return user;
  }

  // 3) POST create user + lecture du header Authorization
  @Post()
  createUser(
    @Body() newUser: CreateUserDto,
    @Headers('authorization') auth: string,
  ) {
    const id = this.users.length ? Math.max(...this.users.map(u => u.id)) + 1 : 1;
    const user: User = { id, status: 'active', ...newUser };
    this.users.push(user);
    return {
      message: 'Utilisateur ajouté avec succès',
      user,
      headerAuthorizationValue: auth || null,
    };
  }

  // 4) PUT update user (utilise CreateUserDto)
  @Put(':id')
  updateUser(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatedUser: CreateUserDto,
  ) {
    const index = this.users.findIndex((u) => u.id === id);
    if (index === -1) throw new NotFoundException(`Utilisateur avec id ${id} introuvable`);
    this.users[index] = { ...this.users[index], ...updatedUser };
    return { message: 'Utilisateur modifié', user: this.users[index] };
  }

  // 5) DELETE user by id
  @Delete(':id')
  deleteUser(@Param('id', ParseIntPipe) id: number) {
    const lengthBefore = this.users.length;
    this.users = this.users.filter((u) => u.id !== id);
    if (this.users.length === lengthBefore) throw new NotFoundException(`Utilisateur avec id ${id} introuvable`);
    return { message: 'Utilisateur supprimé' };
  }

  // 6) route /users/active/:status
  @Get('active/:status')
  getActiveUsers(@Param('status') status: string) {
    return this.users.filter((u) => u.status === status);
  }
}