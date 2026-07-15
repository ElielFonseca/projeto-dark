import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
}

@Injectable()
export class ResponseInterceptor<T>
  implements NestInterceptor<T, ApiResponse<T>>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<ApiResponse<T>> {
    const ctx = context.switchToHttp();
    const response = ctx.getResponse();
    const statusCode = response.statusCode || 200;

    return next.handle().pipe(
      map((data) => {
        if (data?.status && data?.message && data?.data !== undefined) {
          return data;
        }

        let message = 'Operação realizada com sucesso';

        if (data?.message && typeof data.message === 'string' && !data.user) {
          message = data.message;
          const { message: _, ...rest } = data;
          return { status: statusCode, message, data: rest };
        }

        return { status: statusCode, message, data };
      }),
    );
  }
}
