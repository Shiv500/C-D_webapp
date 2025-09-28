import QuoteCard from '../QuoteCard';

export default function QuoteCardExample() {
  return (
    <div className="max-w-md">
      <QuoteCard 
        quote="Success is not final, failure is not fatal: it is the courage to continue that counts."
        author="Winston Churchill"
        position="Former Prime Minister"
      />
    </div>
  );
}