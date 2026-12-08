import type { FieldErrors, FieldValues, Resolver } from 'react-hook-form'
import type { ZodType } from 'zod'

/**
 * Minimal Zod-powered resolver for React Hook Form.
 * Implemented locally so the project is not coupled to a specific
 * @hookform/resolvers ↔ Zod major-version pairing.
 */
export function createZodResolver<T extends FieldValues>(schema: ZodType<T>): Resolver<T> {
  return async (values) => {
    const result = schema.safeParse(values)

    if (result.success) {
      return { values: result.data, errors: {} }
    }

    const errors: Record<string, { type: string; message: string }> = {}

    for (const issue of result.error.issues) {
      const key = String(issue.path[0] ?? '')
      if (key && !errors[key]) {
        errors[key] = { type: issue.code, message: issue.message }
      }
    }

    return { values: {}, errors: errors as unknown as FieldErrors<T> }
  }
}
