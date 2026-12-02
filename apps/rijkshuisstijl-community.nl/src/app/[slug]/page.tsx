import {
  ActionGroup,
  Article,
  ButtonLink,
  Heading,
  Paragraph,
  SideNav,
  SideNavItem,
  SideNavLink,
  SideNavList,
} from '@rijkshuisstijl-community/components-react';
import { BadgeList, DataBadge } from '@utrecht/component-library-react';
import {
  PageBodyContainer,
  PageBodyContent,
  PageBodyMain,
} from '@rijkshuisstijl-community/storybook/src/templates/design-tokens/PageBody';
import SharedFooter from '@rijkshuisstijl-community/storybook/src/templates/shared/footer';
import SharedHeader from '@rijkshuisstijl-community/storybook/src/templates/shared/header';
import components, { ComponentData } from '@rijkshuisstijl-community/storybook/src/templates/componenten/transform';
import { TokenGroupTable } from '@rijkshuisstijl-community/storybook/src/templates/design-tokens/TokenGroupTable';
import { ThemeSwitcher } from './ThemeSwitcher';
import './page.css';

const allComponents = components.map((obj) => {
  return {
    ...obj,
  };
});

export function generateStaticParams() {
  return allComponents;
}

export default async function Page({ params }: PageProps<'/[slug]'>) {
  const { slug } = await params;
  const component = allComponents.find((item) => item.slug === slug);

  if (!component) {
    return;
  }

  return <ComponentPage component={component} />;
}

interface ComponentPageProps {
  component: ComponentData;
}

const ComponentPage = ({ component }: ComponentPageProps) => {
  const {
    slug: currentSlug,
    heading,
    figmaURL,
    figmaEmbedURL,
    description,
    storybookURL,
    nldesignsystemURL,
    designTokenDocs,
  } = component;
  const navigation = allComponents.map(({ slug, heading }) => ({
    href: `/${slug}`,
    label: heading,
    current: slug === currentSlug,
  }));

  const designTokensPath = designTokenDocs?.path;

  return (
    <>
      <SharedHeader />
      <PageBodyContainer>
        <PageBodyContent layout="side-nav">
          <SideNav className="rhc-side-nav" heading="Submenu">
            <SideNavList>
              {navigation.map(({ href, label }) => (
                <SideNavItem key={href}>
                  <SideNavLink href={href}>{label}</SideNavLink>
                </SideNavItem>
              ))}
            </SideNavList>
          </SideNav>
          <PageBodyMain className="test">
            <Article>
              <Heading level={1}>{heading}</Heading>
              {description && <Paragraph purpose="lead">{description}</Paragraph>}
              <dl>
                <dt>NLDS Status:</dt>
                <dd>{component.nlStatus}</dd>
                <dt>Oorsprong:</dt>
                <dd>{component.oorsprong}</dd>
              </dl>
              <ActionGroup direction="column">
                {storybookURL && (
                  <ButtonLink appearance="secondary-action-button" href={storybookURL} target="_blank">
                    Bekijk {heading} in Storybook
                  </ButtonLink>
                )}
                {figmaURL && (
                  <ButtonLink appearance="secondary-action-button" href={figmaURL} target="_blank">
                    Bekijk {heading} in Figma
                  </ButtonLink>
                )}
                {nldesignsystemURL && (
                  <ButtonLink appearance="secondary-action-button" href={nldesignsystemURL} target="_blank">
                    Bekijk {heading} bij NL Design System
                  </ButtonLink>
                )}
              </ActionGroup>
              <Heading level={2} id="supported-techniques">
                Ondersteunde technieken
              </Heading>
              <BadgeList
                aria-label={`Ondersteunde technieken voor ${component.heading}`}
                className="rhc-templates-badgelist"
                role="group"
              >
                {component.frameworks.map((framework) => (
                  <DataBadge key={framework} value={framework}>
                    {framework}
                  </DataBadge>
                ))}
              </BadgeList>
              {figmaEmbedURL && (
                <>
                  <Heading level={2} id="figma">
                    Figma
                  </Heading>
                  <details>
                    <summary>Bekijk Figma</summary>
                    <iframe
                      aria-label={`De component "${component.heading}" in Figma`}
                      src={figmaEmbedURL}
                      height="450px"
                      width="100%"
                      allowFullScreen
                      frameBorder={0}
                    ></iframe>
                  </details>
                </>
              )}
              {designTokensPath ? (
                <>
                  <Heading level={2} id="design-tokens">
                    Design Tokens
                  </Heading>
                  <ThemeSwitcher />
                  <TokenGroupTable path={designTokensPath} />
                </>
              ) : null}
            </Article>
          </PageBodyMain>
        </PageBodyContent>
      </PageBodyContainer>
      <SharedFooter />
    </>
  );
};
