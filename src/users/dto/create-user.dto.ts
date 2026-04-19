export class CreateUserDto {
  name: string;
  email: string;
  role: 'BIGSUNG' | 'LARGESUNG' | 'SUNG' | 'ADMIN' | 'SUPERADMIN';
}
