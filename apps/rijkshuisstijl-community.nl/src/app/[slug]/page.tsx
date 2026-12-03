import {
  ActionGroup,
  Article,
  ButtonLink,
  Heading,
  Paragraph,
  Separator,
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
import { mapping as componentIllustration } from '@rijkshuisstijl-community/storybook/src/templates/componenten/ComponentIllustration';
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

  const illustration =
    Object.hasOwn(componentIllustration, heading) &&
    componentIllustration[heading]({
      title: heading,
      labelId: `${currentSlug}-img-caption`,
    });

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
              <div className="rhc-page-body-main-title-row">
                <Heading className="page-body-main-heading" level={2}>
                  {heading}
                </Heading>
                <BadgeList
                  aria-label={`Status en oorsprong van ${heading}`}
                  className="rhc-templates-badgelist"
                  role="group"
                >
                  {component.nlStatus && (
                    <DataBadge value={`NLDS Status: ${component.nlStatus}`}>
                      NLDS Status: {component.nlStatus}
                    </DataBadge>
                  )}
                  {component.oorsprong && (
                    <DataBadge value={`Oorsprong: ${component.oorsprong}`}>Oorsprong: {component.oorsprong}</DataBadge>
                  )}
                </BadgeList>
              </div>

              {description && (
                <Paragraph className="rhc-page-body-main-paragraph" purpose="lead">
                  {description}
                </Paragraph>
              )}

              {illustration && <div className="rhc-page-body-main-illustration">{illustration}</div>}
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
              <Separator />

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
