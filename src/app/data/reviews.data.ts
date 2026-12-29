import { Review } from '../shared/models/home-sections.model';

/**
 * Real reviews only. New ones arrive in the superadmin portal under contact messages, starting
 * with "Website review". Copy an approved one here, for example:
 * { rating: 5, text: 'What they wrote', author: 'Their name, their school and role' },
 */
export const REVIEWS: Review[] = [];
