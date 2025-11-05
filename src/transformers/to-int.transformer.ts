import { TransformFnParams } from 'class-transformer';

export function toInt({ value }: TransformFnParams): number {
  const parsed = parseInt(value, 10);
  return isNaN(parsed) ? 0 : parsed;
}
