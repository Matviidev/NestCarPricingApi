import { User } from '../users/user.entity';

declare module 'express-serve-static-core' {
  interface Request {
    currentUser?: User;
  }
}
