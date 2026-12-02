import { PropsWithChildren } from 'react';

export default function SharedMainPageContent({ children }: Readonly<PropsWithChildren<{}>>) {
  return (
    <div className="rhc-page-section ">
      <div className="rhc-page-section__content rhc-page-section--main-content">{children}</div>
    </div>
  );
}
