import { type Meta, moduleMetadata, type StoryObj } from '@storybook/angular';
import { provideTablerIcons, TablerIconComponent } from 'angular-tabler-icons';
import { IconCalendarCheck, IconHome, IconSearch, IconTransfer, IconUser } from 'angular-tabler-icons/icons';
import readme from './navigation-bar.md';
import {
  EndItemDirective,
  HeadingItemDirective,
  IconComponent,
  NavbarComponent,
  NavbarItemComponent,
} from '../../../components-angular/src/public-api';

const meta: Meta<NavbarComponent> = {
  title: 'Navigation Bar',
  id: 'rhc-navigation-bar',
  component: NavbarComponent,
  decorators: [
    moduleMetadata({
      imports: [NavbarItemComponent, HeadingItemDirective, TablerIconComponent],
      providers: [
        provideTablerIcons({
          IconHome,
          IconUser,
          IconSearch,
          IconCalendarCheck,
          IconTransfer,
        }),
      ],
    }),
  ],
  argTypes: {
    showEndItems: {
      type: 'boolean',
    },
  },
  args: {
    showEndItems: false,
  },
  parameters: {
    docs: {
      description: {
        component: readme,
      },
    },
  },
  render: ({ showEndItems }) => ({
    template: `
    <rhc-navigation-bar [showEndItems]=${showEndItems}>
        <li rhc-navigation-bar-item href="#">
            Link
        </li>
        <li rhc-navigation-bar-item href="#">
            Link
        </li>
        <li rhc-navigation-bar-item href="#">
            Link
        </li>
        <li rhc-navigation-bar-item rhcEndItem href="#">
            Link
        </li>
    </rhc-navigation-bar>
    `,
    props: {
      showEndItems,
    },
  }),
};

export default meta;

export const Default: StoryObj<NavbarComponent> = {};

export const WithIcons: StoryObj<NavbarComponent> = {
  render: () => ({
    template: `
    <rhc-navigation-bar>
        <li rhc-navigation-bar-item href="#">
            <rhc-icon>
              <i-tabler name="home"/>
            </rhc-icon>
            Link
        </li>
        <li rhc-navigation-bar-item href="#">
            <rhc-icon>
              <i-tabler name="search"/>
            </rhc-icon>
            Link
        </li>
        <li rhc-navigation-bar-item href="#">
            <rhc-icon>
              <i-tabler name="transfer"/>
            </rhc-icon>
            Link
        </li>
        <li rhc-navigation-bar-item href="#">
            <rhc-icon>
              <i-tabler name="user"/>
            </rhc-icon>
            Link
        </li>
    </rhc-navigation-bar>
    `,
    moduleMetadata: {
      imports: [IconComponent],
    },
  }),
};

export const WithHeading: StoryObj<NavbarComponent> = {
  render: () => ({
    template: `
    <rhc-navigation-bar>
        <li rhc-navigation-bar-item rhcHeadingItem href="#">
            Heading
        </li>
        <li rhc-navigation-bar-item href="#">
            <rhc-icon>
              <i-tabler name="search"/>
            </rhc-icon>
            Link
        </li>
        <li rhc-navigation-bar-item href="#">
            <rhc-icon>
              <i-tabler name="transfer"/>
            </rhc-icon>
            Link
        </li>
        <li rhc-navigation-bar-item href="#">
            <rhc-icon>
              <i-tabler name="user"/>
            </rhc-icon>
            Link
        </li>
    </rhc-navigation-bar>
    `,
    moduleMetadata: {
      imports: [IconComponent, HeadingItemDirective],
    },
  }),
};

export const WithEndItems: StoryObj<NavbarComponent> = {
  render: () => ({
    template: `
    <rhc-navigation-bar [showEndItems]="true">
        <li rhc-navigation-bar-item href="#">
            <rhc-icon>
              <i-tabler name="home"/>
            </rhc-icon>
            Link
        </li>
        <li rhc-navigation-bar-item href="#">
            <rhc-icon>
              <i-tabler name="search"/>
            </rhc-icon>
            Link
        </li>
        <li rhc-navigation-bar-item href="#">
            <rhc-icon>
              <i-tabler name="transfer"/>
            </rhc-icon>
            Link
        </li>
        <li rhc-navigation-bar-item rhcEndItem href="#">
            <rhc-icon>
              <i-tabler name="user"/>
            </rhc-icon>
            Link
        </li>
        <li rhc-navigation-bar-item rhcEndItem href="#">
            <rhc-icon>
              <i-tabler name="calendar-check"/>
            </rhc-icon>
            Link
        </li>
    </rhc-navigation-bar>
    `,
    moduleMetadata: {
      imports: [IconComponent, HeadingItemDirective, EndItemDirective],
    },
  }),
};
