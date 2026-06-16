import { ApiProperty } from '@nestjs/swagger';

export class CreateServiceDto {
  @ApiProperty({ example: 'Diseño de logo profesional' })
  title!: string;

  @ApiProperty({ example: 'Diseño' })
  category!: string;

  @ApiProperty({
    example: 'Incluye diseño original, 3 revisiones y archivos en formatos vectoriales',
  })
  description!: string;

  @ApiProperty({ example: 150 })
  price!: number;
}
