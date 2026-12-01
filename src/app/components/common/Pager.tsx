import Button from '@mui/material/Button';

export function Pager({ page, hasNext, onChange }: { page: number; hasNext: boolean; onChange: (page: number) => void }) {
  if (page === 1 && !hasNext) return null;

  return (
    <nav className="page-pager" aria-label="Pagination">
      <Button variant="outlined" disabled={page === 1} onClick={() => onChange(page - 1)}>Previous</Button>
      <span>Page {page}</span>
      <Button variant="outlined" disabled={!hasNext} onClick={() => onChange(page + 1)}>Next</Button>
    </nav>
  );
}
