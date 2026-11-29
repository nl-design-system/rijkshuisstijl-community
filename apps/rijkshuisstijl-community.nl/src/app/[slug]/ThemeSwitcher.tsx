'use client';

import { Button, FormField } from '@rijkshuisstijl-community/components-react';
import { extendTokens } from '@rijkshuisstijl-community/storybook/src/templates/design-tokens/TokenGroupTable';
import { ActionGroup, ColorSample, Paragraph, Select } from '@utrecht/component-library-react';
import { useState } from 'react';

const themes = [
  {
    title: 'Lintblauw',
    id: 'lintblauw',
    json: import('@rijkshuisstijl-community/design-tokens/dist/lintblauw/tokens.json'),
    color: 'var(--rhc-color-lintblauw-500)',
  },
  {
    title: 'Hemelblauw',
    id: 'hemelblauw',
    json: import('@rijkshuisstijl-community/design-tokens/dist/hemelblauw/tokens.json'),
    color: 'var(--rhc-color-hemelblauw-500)',
  },
  {
    title: 'Groen',
    id: 'groen',
    json: import('@rijkshuisstijl-community/design-tokens/dist/groen/tokens.json'),
    color: 'var(--rhc-color-groen-500)',
  },
  {
    title: 'Oranje',
    id: 'oranje',
    json: import('@rijkshuisstijl-community/design-tokens/dist/oranje/tokens.json'),
    color: 'var(--rhc-color-oranje-500)',
  },
  {
    title: 'Paars',
    id: 'paars',
    json: import('@rijkshuisstijl-community/design-tokens/dist/paars/tokens.json'),
    color: 'var(--rhc-color-paars-500)',
  },
  {
    title: 'Robijnrood',
    id: 'robijnrood',
    json: import('@rijkshuisstijl-community/design-tokens/dist/robijnrood/tokens.json'),
    color: 'var(--rhc-color-robijnrood-500)',
  },
];

const setTheme = async (themeId: string) => {
  const theme = themes.find((theme) => theme.id === themeId);

  if (theme) {
    const tokenGroupTable = document.querySelector('clippy-token-group-table');
    const json = await theme.json;
    if (tokenGroupTable) {
      tokenGroupTable.setAttribute('theme', JSON.stringify(extendTokens(json)));
    }
  }
};

export const ThemeSwitcherSelect = () => (
  <FormField
    id="example-thema"
    label="Thema"
    descriptionId="required-but-unused"
    errorMessageId="required-but-unused"
    statusId="required-but-unused"
    input={
      <Select
        id="example-thema"
        onChange={async (evt) => {
          setTheme(evt.target.value);
        }}
      >
        {themes.map(({ id, title }) => (
          <option key={id} value={id}>
            {title}
          </option>
        ))}
      </Select>
    }
  />
);

export const ThemeSwitcher = () => {
  const [currentTheme, setCurrentTheme] = useState('lintblauw');
  return (
    <>
      <Paragraph>Bekijk een thema:</Paragraph>
      <ActionGroup>
        {themes.map(({ id, title, color }) => (
          <Button
            iconOnly
            purpose="subtle"
            key={id}
            value={id}
            iconStart={<ColorSample color={color}></ColorSample>}
            onClick={() => {
              setCurrentTheme(id);
              setTheme(id);
            }}
            aria-pressed={currentTheme === id}
            pressed={currentTheme === id}
          >
            {title}
          </Button>
        ))}
      </ActionGroup>
    </>
  );
};
