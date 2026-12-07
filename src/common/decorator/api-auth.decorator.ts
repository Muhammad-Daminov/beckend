import { applyDecorators } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiForbiddenResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

export const ApiAuth = () =>
  applyDecorators(
    ApiBearerAuth('access-token'),
    ApiUnauthorizedResponse({ description: "Access token yaroqsiz yoki yo'q" }),
    ApiForbiddenResponse({
      description:
        'bu amalni bajara olmaysiz',
    }),
  );
