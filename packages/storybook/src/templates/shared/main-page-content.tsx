import { PropsWithChildren } from 'react';

export default function SharedMainPageContent({ children }: Readonly<PropsWithChildren<{}>>) {
  return (
    <div className="rhc-page-section">
      <div className="rhc-page-section__content">{children}</div>
    </div>
  );
}
