import { IsEmail, IsNotEmpty } from 'class-validator';

export class CreateUserDto {
  @IsNotEmpty({ message: 'Le username est obligatoire !' })
  username: string;

  @IsEmail({}, { message: 'L\'email est invalide !' })
  email: string;
}