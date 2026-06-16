import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsNotEmpty, IsString, IsNumber, Min } from 'class-validator';

export class CreateServiceDto {
  @ApiProperty({ example: 'Diseño de logo profesional' })
  @IsNotEmpty()
  @IsString()
  title!: string;

  @ApiProperty({ example: 'Diseño' })
  @IsNotEmpty()
  @IsString()
  category!: string;

  @ApiProperty({
    example: 'Incluye diseño original, 3 revisiones y archivos en formatos vectoriales',
  })
  @IsNotEmpty()
  @IsString()
  description!: string;

  @ApiProperty({ example: 150 })
  @Type(() => Number)
  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  price!: number;
}
