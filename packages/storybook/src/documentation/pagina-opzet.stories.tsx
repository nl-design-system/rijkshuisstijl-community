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
      story: { inline: false, height: '700px' },
    },
  },
} satisfies Meta;

export default meta;

export const Voorbeeld: StoryObj<typeof meta> = {
  render: () => (
    <>
      <SharedHeader />
      <section className="rhc-page-section">
        <div className="rhc-page-section__content">
          <p>Page Section 1</p>
        </div>
      </section>
      <section className="rhc-page-section" style={{ backgroundColor: '#f3f3f3' }}>
        <div className="rhc-page-section__content">
          <p>Page Section 2 (andere achtergrondkleur voor een odd/even ritme)</p>
        </div>
      </section>
      <SharedFooter />
    </>
  ),
};
