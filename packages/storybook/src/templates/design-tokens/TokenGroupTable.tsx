'use client';

import {
  addTokenSubTypeExtensions,
  resolveConfigRefs,
  upgradeLegacyTokens,
} from '@nl-design-system-community/design-tokens-schema';
import dtcgTokens from '@rijkshuisstijl-community/design-tokens/dist/lintblauw/tokens.json';
import {
  type DetailedHTMLProps as ReactDetailedHTMLProps,
  type HTMLAttributes as ReactHTMLAttributes,
  useEffect,
} from 'react';

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'clippy-token-group-table': ReactDetailedHTMLProps<ReactHTMLAttributes<HTMLElement>, HTMLElement> & {
        path?: string;
        theme?: string;
      };
    }
  }
}

export interface TokenGroupTableProps {
  path: string;
  tokens?: object;
}

export const extendTokens = (tokens: object) =>
  addTokenSubTypeExtensions(resolveConfigRefs(upgradeLegacyTokens(structuredClone(tokens as any))));

export const TokenGroupTable = ({ path, tokens = dtcgTokens }: TokenGroupTableProps) => {
  useEffect(() => {
    // Lit elements extend HTMLElement, so only load them in the browser (not during SSR)
    import('@nl-design-system-community/clippy-components/clippy-token-group-table');
  }, []);

  // clippy components need DTCG 2025 tokens: color strings upgraded to {colorSpace, components} objects, refs resolved via the `resolved-as` extension, and path-based subtypes (needed for dimension samples)
  const extendedTokens = extendTokens(tokens);

  return (
    <clippy-token-group-table
      actions-label="Acties"
      copy-label="Kopieër"
      example-label="Voorbeeld"
      name-label="Naam"
      path={path}
      theme={JSON.stringify(extendedTokens)}
      value-label="Waarde"
    />
  );
};
