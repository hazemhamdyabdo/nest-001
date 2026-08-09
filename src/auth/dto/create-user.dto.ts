import { IsNotEmpty } from 'class-validator';

export class createUserDto {
  @IsNotEmpty()
  userName!: string;

  // @IsStrongPassword()
  @IsNotEmpty()
  password!: string;
}
