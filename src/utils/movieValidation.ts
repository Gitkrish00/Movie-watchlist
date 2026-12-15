export interface MovieFormValues {
  title: string
  director: string
  year: string
  genre: string
  rating: string
  status: string
  notes: string
}

export type MovieFormErrors = Partial<Record<keyof MovieFormValues, string>>

export const GENRE_OPTIONS = [
  'Action',
  'Animation',
  'Comedy',
  'Crime',
  'Drama',
  'Fantasy',
  'Horror',
  'Romance',
  'Sci-Fi',
  'Thriller',
].map((genre) => ({ value: genre, label: genre }))

export const STATUS_OPTIONS = [
  { value: 'want-to-watch', label: 'Want to watch' },
  { value: 'watching', label: 'Watching' },
  { value: 'watched', label: 'Watched' },
]

export function validateMovie(values: MovieFormValues): MovieFormErrors {
  const errors: MovieFormErrors = {}
  const maxYear = new Date().getFullYear() + 1

  const title = values.title.trim()
  if (title === '') {
    errors.title = 'Title is required.'
  } else if (title.length < 2) {
    errors.title = 'Title must be at least 2 characters.'
  }

  if (values.director.trim() === '') {
    errors.director = 'Director is required.'
  }

  const year = Number(values.year)
  if (values.year.trim() === '') {
    errors.year = 'Year is required.'
  } else if (!Number.isInteger(year) || year < 1888 || year > maxYear) {
    errors.year = `Year must be a whole number between 1888 and ${maxYear}.`
  }

  const rating = Number(values.rating)
  if (values.rating.trim() === '') {
    errors.rating = 'Rating is required.'
  } else if (Number.isNaN(rating) || rating < 0 || rating > 10) {
    errors.rating = 'Rating must be a number between 0 and 10.'
  }

  if (values.genre === '') {
    errors.genre = 'Please choose a genre.'
  }

  if (!STATUS_OPTIONS.some((option) => option.value === values.status)) {
    errors.status = 'Please choose a status.'
  }

  if (values.notes.length > 200) {
    errors.notes = 'Notes must be 200 characters or fewer.'
  }

  return errors
}