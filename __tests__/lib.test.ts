import { validateISBN, formatISBN } from '@/lib/validation';
import {
  bookSchema,
  collectionSchema,
  quoteSchema,
  readingSessionSchema,
} from '@/lib/schemas';
import { normalizeGenre, normalizeGenres, STANDARD_GENRES } from '@/lib/genre-mapper';
import { detectCSVFormat, getFormatDescription } from '@/lib/csv-format-detector';

describe('ISBN validation & formatting', () => {
  it('validates canonical ISBN-10 including X check digit', () => {
    expect(validateISBN('0-306-40615-2')).toMatchObject({ valid: true, type: 'ISBN-10' });
    expect(validateISBN('080442957X')).toMatchObject({ valid: true, type: 'ISBN-10' });
  });

  it('validates canonical ISBN-13 checksums', () => {
    expect(validateISBN('978-0-306-40615-7')).toMatchObject({ valid: true, type: 'ISBN-13' });
    expect(validateISBN('9780134685991')).toMatchObject({ valid: true, type: 'ISBN-13' });
  });

  it('rejects malformed or bad-checksum ISBNs', () => {
    expect(validateISBN('')).toMatchObject({ valid: false, type: null });
    expect(validateISBN('9780306406150').valid).toBe(false);
    expect(validateISBN('12345').valid).toBe(false);
    expect(validateISBN('978-ABC-12345').valid).toBe(false);
  });

  it('formats 10-digit and 13-digit ISBNs cleanly', () => {
    expect(formatISBN('0306406152')).toBe('0-306-40615-2');
    expect(formatISBN('9780306406157')).toBe('978-0-306-40615-7');
  });
});

describe('Zod domain schemas', () => {
  it('accepts a valid book payload and rejects invalid ISBNs or page counts', () => {
    const validBook = {
      title: 'The Pragmatic Programmer',
      author: 'David Thomas & Andrew Hunt',
      isbn: '978-0-13-595705-9',
      readingStatus: 'Currently Reading' as const,
      rating: 5,
      currentPage: 120,
      totalPages: 352,
    };
    expect(bookSchema.safeParse(validBook).success).toBe(true);

    // Invalid ISBN checksum must fail validation
    const badIsbn = { ...validBook, isbn: '9780135957050' };
    expect(bookSchema.safeParse(badIsbn).success).toBe(false);

    // currentPage > totalPages must fail validation
    const badPages = { ...validBook, currentPage: 400, totalPages: 352 };
    expect(bookSchema.safeParse(badPages).success).toBe(false);
  });

  it('validates collections, quotes, and reading sessions', () => {
    expect(
      collectionSchema.safeParse({
        name: 'Sci-Fi Classics',
        color: '#8b6f47',
        icon: '🚀',
      }).success
    ).toBe(true);
    expect(
      collectionSchema.safeParse({ name: 'Bad Color', color: 'brown', icon: '📚' }).success
    ).toBe(false);

    const bookId = '550e8400-e29b-41d4-a716-446655440000';
    expect(
      quoteSchema.safeParse({ bookId, text: 'Fear is the mind-killer.', pageNumber: 12 }).success
    ).toBe(true);

    expect(
      readingSessionSchema.safeParse({ bookId, startPage: 10, endPage: 45, duration: 30 }).success
    ).toBe(true);
    expect(
      readingSessionSchema.safeParse({ bookId, startPage: 50, endPage: 20, duration: 30 }).success
    ).toBe(false);
  });
});

describe('Genre normalization & hierarchy filtering', () => {
  it('maps API variants into standard genre categories', () => {
    expect(normalizeGenre('sci-fi')).toBe(STANDARD_GENRES.SCIENCE_FICTION);
    expect(normalizeGenre('Fiction / Fantasy / Epic')).toBe(STANDARD_GENRES.FANTASY);
    expect(normalizeGenre('Police Procedural')).toBe(STANDARD_GENRES.MYSTERY);
  });

  it('deduplicates, removes parent genres when specific child exists, and caps maxGenres', () => {
    expect(normalizeGenres('Fiction, High Fantasy, Sci-Fi, Mystery, Horror', 3)).toBe(
      'Fantasy, Science Fiction, Mystery & Thriller'
    );
    expect(normalizeGenres('')).toBeNull();
    expect(normalizeGenres(null)).toBeNull();
  });
});

describe('CSV format detection', () => {
  const makeMockFile = (content: string) =>
    ({ text: async () => content }) as unknown as File;

  it('detects Goodreads CSV exports with high confidence', async () => {
    const csv =
      'Book Id,Title,Author,Author l-f,ISBN,My Rating,Exclusive Shelf,Bookshelves,Date Read\n' +
      '1,Dune,Frank Herbert,"Herbert, Frank",9780441172719,5,read,sci-fi,2024/01/15';
    const result = await detectCSVFormat(makeMockFile(csv));
    expect(result.format).toBe('goodreads');
    expect(result.confidence).toBeGreaterThanOrEqual(0.5);
    expect(getFormatDescription(result)).toContain('Goodreads CSV detected');
  });

  it('falls back to generic CSV when Goodreads headers are absent', async () => {
    const csv = 'title,author,isbn,status\nDune,Frank Herbert,9780441172719,Finished';
    const result = await detectCSVFormat(makeMockFile(csv));
    expect(result.format).toBe('generic');
    expect(getFormatDescription(result)).toBe('Generic CSV format detected');
  });
});
