import { useState } from 'react'
import type { FormEvent } from 'react'
import type { MovieStatus } from '../types/movie'
import type { MovieInput } from '../services/movieService'
import FormField from './FormField'
import SelectField from './SelectField'
import {
  GENRE_OPTIONS,
  STATUS_OPTIONS,
  validateMovie,
} from '../utils/movieValidation'
import type { MovieFormValues } from '../utils/movieValidation'

interface MovieFormProps {
  initialValues?: MovieInput
  submitLabel: string
  onSubmit: (input: MovieInput) => Promise<void>
}

const emptyValues: MovieFormValues = {
  title: '',
  director: '',
  year: '',
  genre: '',
  rating: '',
  status: '',
  notes: '',
}

function toFormValues(movie?: MovieInput): MovieFormValues {
  if (!movie) return emptyValues
  return {
    title: movie.title,
    director: movie.director,
    year: String(movie.year),
    genre: movie.genre,
    rating: String(movie.rating),
    status: movie.status,
    notes: movie.notes,
  }
}

function MovieForm({ initialValues, submitLabel, onSubmit }: MovieFormProps) {
  const [values, setValues] = useState<MovieFormValues>(
    toFormValues(initialValues),
  )
  const [touched, setTouched] = useState<
    Partial<Record<keyof MovieFormValues, boolean>>
  >({})
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  const errors = validateMovie(values)
  const isValid = Object.keys(errors).length === 0

  function setField(field: keyof MovieFormValues, value: string) {
    setValues((previous) => ({ ...previous, [field]: value }))
  }

  function touch(field: keyof MovieFormValues) {
    setTouched((previous) => ({ ...previous, [field]: true }))
  }

  function visibleError(field: keyof MovieFormValues) {
    return touched[field] ? errors[field] : undefined
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!isValid) return
    setSubmitting(true)
    setFormError(null)
    try {
      await onSubmit({
        title: values.title.trim(),
        director: values.director.trim(),
        year: Number(values.year),
        genre: values.genre,
        rating: Number(values.rating),
        status: values.status as MovieStatus,
        notes: values.notes.trim(),
      })
    } catch (err) {
      setFormError((err as Error).message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <FormField
        id="title"
        label="Title"
        value={values.title}
        onChange={(v) => setField('title', v)}
        onBlur={() => touch('title')}
        error={visibleError('title')}
      />
      <FormField
        id="director"
        label="Director"
        value={values.director}
        onChange={(v) => setField('director', v)}
        onBlur={() => touch('director')}
        error={visibleError('director')}
      />
      <FormField
        id="year"
        label="Year"
        type="number"
        value={values.year}
        onChange={(v) => setField('year', v)}
        onBlur={() => touch('year')}
        error={visibleError('year')}
      />
      <SelectField
        id="genre"
        label="Genre"
        value={values.genre}
        options={GENRE_OPTIONS}
        onChange={(v) => setField('genre', v)}
        onBlur={() => touch('genre')}
        error={visibleError('genre')}
      />
      <FormField
        id="rating"
        label="Rating (0 to 10)"
        type="number"
        value={values.rating}
        onChange={(v) => setField('rating', v)}
        onBlur={() => touch('rating')}
        error={visibleError('rating')}
      />
      <SelectField
        id="status"
        label="Status"
        value={values.status}
        options={STATUS_OPTIONS}
        onChange={(v) => setField('status', v)}
        onBlur={() => touch('status')}
        error={visibleError('status')}
      />
      <FormField
        id="notes"
        label="Notes (optional)"
        value={values.notes}
        onChange={(v) => setField('notes', v)}
        onBlur={() => touch('notes')}
        error={visibleError('notes')}
      />
      {formError && (
        <p role="alert" className="field-error">
          {formError}
        </p>
      )}
      <button type="submit" disabled={!isValid || submitting}>
        {submitting ? 'Saving...' : submitLabel}
      </button>
    </form>
  )
}

export default MovieForm