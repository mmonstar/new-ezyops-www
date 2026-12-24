import { notFound } from 'next/navigation';

// With one root layout per site there is no shared 404 page, so unknown paths
// are caught here to keep the 404 inside the 이지옵스 layout.
export default function UnknownPage() {
  notFound();
}
