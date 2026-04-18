import Dexie from 'dexie';

export const db = new Dexie('SemantrisDB');

db.version(1).stores({
  scores: '++id, score, date' // Primary key id, and indexes on score, date
});
