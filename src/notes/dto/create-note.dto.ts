import { IsString, IsNotEmpty, IsOptional, Length } from 'class-validator';

export class CreateNoteDto {
  @IsNotEmpty()
  @IsString()
  @Length(1, 10)
  title: string;

  @IsOptional()
  @IsString()
  @Length(1, 50)
  short?: string;

  @IsNotEmpty()
  @IsString()
  @Length(1, 1000)
  content: string;
}
