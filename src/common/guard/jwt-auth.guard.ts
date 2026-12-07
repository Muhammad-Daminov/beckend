import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Token } from '../../infrastructure/lib/Token';
import { IPayload } from '../interface/IPayload.interface';

@Injectable()
export class AuthGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest();
    const authorization = req.headers?.authorization;
    const bearerToken =
      typeof authorization === 'string'
        ? authorization.match(/^Bearer\s+(.+)$/i)?.[1]
        : undefined;
    const accessToken = bearerToken ?? req.cookies?.accessToken;
    if (!accessToken) {
      throw new UnauthorizedException('Tizimga kirishda nosozlik');
    }
    const data = await Token.verifyToken(accessToken, 'access');
    if (!data) {
      throw new UnauthorizedException('Tizimga kirishda nosozlik');
    }
    const user: IPayload = {
      sub: data.sub,
      username: data.username,
      roles: data.roles ?? [],
    };
    req.user = user;
    return true;
  }
}
