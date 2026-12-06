import { applyDecorators } from '@nestjs/common';
import {
  ApiCookieAuth,
  ApiForbiddenResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

export const ApiAuth = () =>
  applyDecorators(
    ApiCookieAuth('accessToken'),
    ApiUnauthorizedResponse({ description: "Access token yaroqsiz yoki yo'q" }),
    ApiForbiddenResponse({
      description:
        'bu amalni bajara olmaysiz',
    }),
  );
