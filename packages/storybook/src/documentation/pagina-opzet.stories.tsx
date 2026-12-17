import { Button, Heading, Paragraph } from '@rijkshuisstijl-community/components-react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import readme from './pagina-opzet.md?raw';
import SharedFooter from '../templates/shared/footer';
import { SharedHeader } from '../templates/shared/header';

const meta = {
  title: 'Pagina Opzet',
  id: 'rhc-pagina-opzet',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: { component: readme },
      story: { inline: false, height: '900px' },
    },
  },
} satisfies Meta;

export default meta;

const label = { margin: 0, fontSize: '0.875rem', textTransform: 'uppercase' as const, letterSpacing: '0.05em' };
const stack = { display: 'flex', flexDirection: 'column' as const, gap: '16px', paddingBlock: '48px' };

export const Voorbeeld: StoryObj<typeof meta> = {
  render: () => (
    <>
      <SharedHeader />

      <section className="rhc-page-section">
        <div className="rhc-page-section__content" style={stack}>
          <p style={label}>Page Section 1</p>
          <Heading level={1}>Welkom</Heading>
          <Paragraph>Dit is de eerste Page Section met een kop en introductietekst.</Paragraph>
          <div>
            <Button purpose="primary">Meer informatie</Button>
          </div>
        </div>
      </section>

      <section className="rhc-page-section" style={{ backgroundColor: '#f3f3f3' }}>
        <div className="rhc-page-section__content" style={stack}>
          <p style={label}>Page Section 2</p>
          <Heading level={2}>Onderwerpen</Heading>
          <div className="rhc-grid">
            <div className="rhc-grid__cell rhc-grid__cell-t-6 rhc-grid__cell-d-4">
              <Heading appearanceLevel={4} level={3}>
                Onderwerp 1
              </Heading>
              <Paragraph>Korte tekst in een blok binnen een Page Section.</Paragraph>
            </div>
            <div className="rhc-grid__cell rhc-grid__cell-t-6 rhc-grid__cell-d-4">
              <Heading appearanceLevel={4} level={3}>
                Onderwerp 2
              </Heading>
              <Paragraph>Korte tekst in een blok binnen een Page Section.</Paragraph>
            </div>
            <div className="rhc-grid__cell rhc-grid__cell-t-6 rhc-grid__cell-d-4">
              <Heading appearanceLevel={4} level={3}>
                Onderwerp 3
              </Heading>
              <Paragraph>Korte tekst in een blok binnen een Page Section.</Paragraph>
            </div>
          </div>
        </div>
      </section>

      <SharedFooter />
    </>
  ),
};
