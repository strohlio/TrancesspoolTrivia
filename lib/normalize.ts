export function normalizeId(raw: string): string {
  const lower = raw.toLowerCase();
  if (lower.includes('matt')) return 'matty';
  if (lower.includes('ariel') || lower.includes('chels')) return 'ariel';
  if (lower.includes('adam')) return 'adam';
  if (lower.includes('shaun')) return 'shaun';
  if (lower.includes('ricci')) return 'ricci';
  if (lower.includes('silberg') || lower.includes('bird') || lower.includes('brad')) return 'brad';
  if (lower.includes('dan')) return 'dan';
  return lower.replaceAll(' ', '');
}
