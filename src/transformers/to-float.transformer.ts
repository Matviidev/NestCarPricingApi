import { TransformFnParams } from 'class-transformer';

export function toFloat({ value }: TransformFnParams): number {
  const parsed = parseFloat(value);
  return isNaN(parsed) ? 0 : parsed;
}
