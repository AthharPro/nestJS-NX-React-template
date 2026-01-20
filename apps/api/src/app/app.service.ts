import { Injectable } from '@nestjs/common';
// import { shared } from '@my-workspace/shared';

@Injectable()
export class AppService {
  getData(): { message: string } {
    return ({ message: 'Hello API' });
  }
}
