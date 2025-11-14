import Papa from 'papaparse';
import type { WordData, CSVImportResult } from '@/types/game.types';

/**
 * Required CSV columns
 */
const REQUIRED_COLUMNS = [
  'word',
  'definition',
  'synonym',
  'antonym',
  'word_family',
  'chinese',
  'difficulty',
  'category',
];

/**
 * Validate word data
 */
function validateWordData(data: any, index: number): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  // Check required fields
  if (!data.word || data.word.trim() === '') {
    errors.push(`Row ${index + 1}: Missing word`);
  }

  // Check difficulty is a number between 1-10
  const difficulty = parseInt(data.difficulty);
  if (isNaN(difficulty) || difficulty < 1 || difficulty > 10) {
    errors.push(`Row ${index + 1}: Difficulty must be a number between 1-10, got "${data.difficulty}"`);
  }

  // Check category exists
  if (!data.category || data.category.trim() === '') {
    errors.push(`Row ${index + 1}: Missing category`);
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Convert CSV row to WordData
 */
function rowToWordData(row: any): WordData {
  return {
    word: (row.word || '').trim(),
    definition: (row.definition || '').trim(),
    synonym: (row.synonym || '').trim(),
    antonym: (row.antonym || '').trim(),
    word_family: (row.word_family || '').trim(),
    chinese: (row.chinese || '').trim(),
    difficulty: parseInt(row.difficulty) || 5,
    category: (row.category || 'general').trim(),
  };
}

/**
 * Parse CSV file and validate
 */
export async function parseCSV(file: File): Promise<CSVImportResult> {
  return new Promise((resolve) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const errors: string[] = [];
        const warnings: string[] = [];

        // Check if file has data
        if (!results.data || results.data.length === 0) {
          return resolve({
            success: false,
            errors: ['CSV file is empty'],
          });
        }

        // Check column headers
        const headers = results.meta.fields || [];
        const missingColumns = REQUIRED_COLUMNS.filter((col) => !headers.includes(col));
        if (missingColumns.length > 0) {
          return resolve({
            success: false,
            errors: [`Missing required columns: ${missingColumns.join(', ')}`],
          });
        }

        // Check row count (must be exactly 52)
        if (results.data.length !== 52) {
          errors.push(`Must have exactly 52 words, found ${results.data.length}`);
        }

        // Validate each row
        const wordData: WordData[] = [];
        let emptyFieldCount = 0;

        results.data.forEach((row: any, index: number) => {
          const validation = validateWordData(row, index);
          if (!validation.valid) {
            errors.push(...validation.errors);
          }

          // Count empty optional fields
          if (!row.synonym) emptyFieldCount++;
          if (!row.antonym) emptyFieldCount++;
          if (!row.word_family) emptyFieldCount++;
          if (!row.chinese) emptyFieldCount++;

          // Convert to WordData
          wordData.push(rowToWordData(row));
        });

        // Warning if too many empty fields
        const totalOptionalFields = results.data.length * 4; // 4 optional fields per row
        const emptyPercentage = (emptyFieldCount / totalOptionalFields) * 100;
        if (emptyPercentage > 10) {
          warnings.push(`${emptyPercentage.toFixed(1)}% of optional fields are empty. This may limit matching variety.`);
        }

        // Return result
        if (errors.length > 0) {
          resolve({
            success: false,
            errors,
            warnings,
          });
        } else {
          resolve({
            success: true,
            data: wordData,
            warnings,
          });
        }
      },
      error: (error) => {
        resolve({
          success: false,
          errors: [`Failed to parse CSV: ${error.message}`],
        });
      },
    });
  });
}

/**
 * Export word data to CSV format
 */
export function exportToCSV(wordData: WordData[], filename: string = 'vocabulary_deck.csv'): void {
  const csv = Papa.unparse(wordData, {
    columns: REQUIRED_COLUMNS,
  });

  // Create download link
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Validate CSV text content (for preview)
 */
export function validateCSVText(csvText: string): CSVImportResult {
  const parsed = Papa.parse(csvText, {
    header: true,
    skipEmptyLines: true,
  });

  const errors: string[] = [];

  // Check headers
  const headers = parsed.meta.fields || [];
  const missingColumns = REQUIRED_COLUMNS.filter((col) => !headers.includes(col));
  if (missingColumns.length > 0) {
    errors.push(`Missing columns: ${missingColumns.join(', ')}`);
  }

  // Check row count
  if (parsed.data.length !== 52) {
    errors.push(`Must have exactly 52 rows, found ${parsed.data.length}`);
  }

  return {
    success: errors.length === 0,
    data: parsed.data.length === 52 ? parsed.data.map(rowToWordData) : undefined,
    errors: errors.length > 0 ? errors : undefined,
  };
}
