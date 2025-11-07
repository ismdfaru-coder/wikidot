import EmptyState from '../EmptyState';

export default function EmptyStateExample() {
  return <EmptyState onSuggestionClick={(q) => console.log('Suggestion clicked:', q)} />;
}
