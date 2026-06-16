import { ApiProperty } from '@nestjs/swagger';

export class PublicServiceDto {
  @ApiProperty({ example: 1 })
  id!: number;

  @ApiProperty({ example: 'Diseño de logo profesional' })
  title!: string;

  @ApiProperty({ example: 'Diseño' })
  category!: string;

  @ApiProperty({ example: 'Incluye diseño original, 3 revisiones y archivos en formatos vectoriales' })
  description!: string;

  @ApiProperty({ example: 150 })
  price!: number;

  @ApiProperty({ example: 'John Freelancer' })
  providerName!: string;
}
