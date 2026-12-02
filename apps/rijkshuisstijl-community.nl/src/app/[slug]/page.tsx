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
      <PageBodyContainer className="rhc-page-body-container">
        <PageBodyContent className="rhc-page-body-content" layout="side-nav">
          <SideNav className="rhc-side-nav" heading="Submenu">
            <SideNavList>
              {navigation.map(({ href, label }) => (
                <SideNavItem className="rhc-side-nav-item" key={href}>
                  <SideNavLink className="rhc-side-nav-link" href={href}>
                    {label}
                  </SideNavLink>
                </SideNavItem>
              ))}
            </SideNavList>
          </SideNav>
          <PageBodyMain className="rhc-page-body-main">
            <Article className="rhc-page-body-main-article">
              <Heading className="page-body-main-heading" level={2}>
                {heading}
              </Heading>

              {description && (
                <Paragraph className="rhc-page-body-main-paragraph" purpose="lead">
                  {description}
                </Paragraph>
              )}
              <Heading className="page-body-main-heading" level={3} id="supported-techniques">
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

              <dl className="section">
                <dt className="vraag">NLDS Status:</dt>
                <dt>{component.nlStatus}</dt>
                <dt className="vraag">Oorsprong:</dt>
                <dt>{component.oorsprong}</dt>
              </dl>

              <ActionGroup className="action-group" direction="row">
                Bekijk {heading} in:
                {storybookURL && (
                  <ButtonLink appearance="secondary-action-button" href={storybookURL} target="_blank">
                    Storybook
                  </ButtonLink>
                )}
                {figmaURL && (
                  <ButtonLink appearance="secondary-action-button" href={figmaURL} target="_blank">
                    Figma
                  </ButtonLink>
                )}
                {nldesignsystemURL && (
                  <ButtonLink appearance="secondary-action-button" href={nldesignsystemURL} target="_blank">
                    NL Design System
                  </ButtonLink>
                )}
              </ActionGroup>

              {figmaEmbedURL && (
                <>
                  <Heading className="page-body-main-heading" level={3} id="figma">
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
                  <Heading className="page-body-main-heading" level={3} id="design-tokens">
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
