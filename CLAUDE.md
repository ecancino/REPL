# REPL Project

A TypeScript project for experimenting with various utilities and functions.

## Project Structure

- **Language**: TypeScript
- **Package Manager**: Yarn 4.6.0
- **Testing**: Vitest
- **Linting**: ESLint with opinionated rules
- **Formatting**: Prettier

## Available Scripts

- `yarn test` - Run tests
- `yarn build` - Build TypeScript
- `yarn lint` - Lint code
- `yarn format` - Format code

## Features

### Word Frequency Analysis (`src/wordFreq.ts`)

A functional utility for analyzing word frequency in text strings. The function:
- Counts word occurrences in input text
- Filters out common stop words (the, and, of, etc.)
- Is case-insensitive
- Handles punctuation and special characters appropriately
- Returns a Map with words as keys and frequencies as values

**Note**: Originally implemented as a class, converted to functional programming paradigm using arrow functions.

## Dependencies

### Runtime
- `zod` - Schema validation
- `@zod/mini` - Lightweight zod alternative
- `uuid` - UUID generation

### Development
- ESLint with multiple plugins for code quality
- Prettier for formatting
- TypeScript for type safety
- Vitest for testing