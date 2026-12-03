'use client';

import { mapping as componentIllustration } from '@rijkshuisstijl-community/storybook/src/templates/componenten/ComponentIllustration';

export const IllustrationView = ({ heading, slug }: { heading: string; slug: string }) => {
  const render = componentIllustration[heading];
  if (typeof render !== 'function') return null;

  return (
    <div className="rhc-page-body-main-illustration">{render({ title: heading, labelId: `${slug}-img-caption` })}</div>
  );
};
