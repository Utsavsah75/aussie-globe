'use client';
import { useSearchParams } from 'next/navigation';
import { ErrorMessage } from 'components';
import { useState, useEffect } from 'react';

const errorMessages = {
  '404': {
    title: '404 - Page Not Found',
    description: 'Sorry, the page you are looking for does not exist.',
    icon: '/icons/finder.svg',
  },
};

export default function ErrorPage() {
  const searchParams = useSearchParams();
  const [code, setCode] = useState<string | null>(null);

  useEffect(() => {
    setCode(searchParams.get('code') || '404');
  }, [searchParams]);

  if (!code) return null;

  const { title, description, icon } = errorMessages[code] || errorMessages['404'];

  return <ErrorMessage icon={icon} title={title} description={description} />;
}
