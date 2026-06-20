import { Suspense } from 'react';
import ErrorContent from './ErrorContent';

export default function ErrorPage() {
  return (
    <Suspense fallback={null}>
      <ErrorContent />
    </Suspense>
  );
}