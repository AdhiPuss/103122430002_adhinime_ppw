import {
  IsString,
  IsNotEmpty,
  MinLength,
  MaxLength,
} from 'class-validator';

export class GenerateAnimeDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(10, {
    message: 'Deskripsi anime minimal 10 karakter.',
  })
  @MaxLength(2000, {
    message: 'Deskripsi anime maksimal 2000 karakter.',
  })
  deskripsi: string;
}
