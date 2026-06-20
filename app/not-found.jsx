import { ErrorMessage } from 'components';

export default function NotFound() {
  return (
    <ErrorMessage
      icon="/icons/finder.svg"
      title="404 - Page Not Found"
      description="Sorry, the page you are looking for does not exist."
    />
  );
}
