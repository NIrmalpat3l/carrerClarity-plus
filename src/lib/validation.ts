import { z } from 'zod';
import { INSTRUMENT_IDS } from '@/instruments/catalog';
import { GENDERS } from './genders';
import { STREAMS } from './streams';

const trimmed = (max: number) => z.string().trim().min(1, 'Required').max(max, `Keep it under ${max} characters`);
const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .transform((v) => (v === '' ? null : v));

export const joinSchema = z.object({
  code: z.string().trim().min(4, 'Enter the room code from your counsellor').max(20),
  name: trimmed(80),
  rollNo: trimmed(30),
  className: trimmed(40),
  age: z.coerce.number({ error: 'Enter your age' }).int('Enter your age in years').min(8, 'Enter your age in years').max(40, 'Enter your age in years'),
  gender: z.enum(GENDERS, { error: 'Choose one' }),
  stream: z.enum(STREAMS, { error: 'Choose one' }),
});

export const loginSchema = z.object({
  email: z.email('Enter a valid email').trim().toLowerCase(),
  password: z.string().min(1, 'Enter your password').max(200),
});

export const roomSchema = z.object({
  name: trimmed(100),
  className: optionalText(60),
  school: optionalText(120),
  instruments: z.array(z.enum(INSTRUMENT_IDS)).min(1, 'Pick at least one assessment'),
  capacity: z
    .string()
    .trim()
    .transform((v) => (v === '' ? null : Number(v)))
    .pipe(z.number().int().min(1).max(5000).nullable()),
  closesAt: z
    .string()
    .trim()
    .transform((v) => (v === '' ? null : new Date(v)))
    .refine((d) => d === null || !Number.isNaN(d.getTime()), 'Invalid date'),
  showResultsToStudents: z.boolean(),
});

export const inviteSchema = z.object({
  email: z.email('Enter a valid email').trim().toLowerCase(),
  role: z.enum(['COUNSELLOR', 'ADMIN']),
});

export const acceptInviteSchema = z
  .object({
    token: z.string().min(10),
    name: trimmed(80),
    password: z.string().min(10, 'Use at least 10 characters').max(200),
    confirm: z.string(),
  })
  .refine((v) => v.password === v.confirm, { path: ['confirm'], message: 'Passwords do not match' });

/** Shape returned by every form action, consumed by useActionState. */
export type FormState = {
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
  ok?: string;
  /** Echo of submitted text fields, so React's post-action form reset doesn't wipe them. */
  values?: Record<string, string>;
} | null;

/** Text fields from a form, minus secrets, for repopulating after an error. */
export function echo(form: FormData, omit: string[] = ['password', 'confirm', 'token']): Record<string, string> {
  const values: Record<string, string> = {};
  for (const [k, v] of form) if (typeof v === 'string' && !omit.includes(k)) values[k] = v;
  return values;
}

export function fieldErrors(error: z.ZodError, form?: FormData): FormState {
  return {
    fieldErrors: z.flattenError(error).fieldErrors as Record<string, string[] | undefined>,
    values: form ? echo(form) : undefined,
  };
}
