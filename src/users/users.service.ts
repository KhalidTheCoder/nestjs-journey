import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/upadte-user-dto';
@Injectable()
export class UsersService {
  private users = [
    { id: 1, name: 'SUNG', email: 'sung@example.com', role: 'BIGSUNG' },
    { id: 2, name: 'Biva', email: 'sung@example.com', role: 'LARGESUNG' },
    { id: 3, name: 'Afia', email: 'sung@example.com', role: 'SUNG' },
    { id: 4, name: 'RIR Buff', email: 'sung@example.com', role: 'ADMIN' },
    { id: 5, name: 'RazBhai', email: 'sung@example.com', role: 'SUPERADMIN' },
  ];

  findAll(role?: 'BIGSUNG' | 'LARGESUNG' | 'SUNG' | 'ADMIN' | 'SUPERADMIN') {
    if (role) {
      return this.users.filter((user) => user.role === role);
    }
    return this.users;
  }

  findOne(id: number) {
    const user = this.users.find((user) => user.id === id);
    return user;
  }

  create(createUserDto: CreateUserDto) {
    const usersByHighestID = [...this.users].sort((a, b) => b.id - a.id);
    const newUser = {
      id: usersByHighestID[0].id + 1,
      ...createUserDto,
    };
    this.users.push(newUser);
    return newUser;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    this.users = this.users.map((user) => {
      if (user.id === id) {
        return { ...user, ...updateUserDto };
      }
      return user;
    });

    return this.findOne(id);
  }

  delete(id: number) {
    const removeUser = this.findOne(id);
    this.users = this.users.filter((user) => user.id !== id);
    return removeUser;
  }
}
