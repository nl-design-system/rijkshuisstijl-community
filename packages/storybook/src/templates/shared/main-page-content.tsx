import { PropsWithChildren } from 'react';

export default function SharedMainPageContent({
  children,
  className,
}: Readonly<PropsWithChildren<{ className?: string }>>) {
  return (
    <div className={`rhc-page-section rhc-page-section--main-content ${className || ''}`}>
      <div className="rhc-page-section__content">{children}</div>
    </div>
  );
}
