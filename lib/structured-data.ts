import { contactDetails } from './contact';
import { dictionary, type Language } from './dictionary';
import { localizedUrl, siteUrl } from './site';

/**
 * Serializes JSON-LD safely for inline <script> tags by escaping `<`.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function buildHomeJsonLd(lang: Language) {
  const t = dictionary[lang];
  const pageUrl = localizedUrl('/', lang);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': `${siteUrl.origin}/#service`,
        name: t.nav.logoText,
        url: pageUrl,
        inLanguage: lang,
        description: t.hero.desc,
        email: contactDetails.email,
        telephone: `+${contactDetails.whatsapp}`,
        founder: {
          '@type': 'Person',
          name: 'Fitrah Ali Akbar',
          jobTitle: t.articleAuthorRole,
          sameAs: [contactDetails.linkedin],
        },
        sameAs: [contactDetails.linkedin],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        inLanguage: lang,
        mainEntity: t.faqList.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };
}

type BlogPostJsonLdInput = {
  title: string;
  description: string;
  url: string;
  datePublished?: string;
  category?: string;
};

export function buildBlogPostJsonLd({
  title,
  description,
  url,
  datePublished,
  category,
}: BlogPostJsonLdInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    url,
    inLanguage: 'id',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    author: {
      '@type': 'Person',
      name: 'Fitrah Ali Akbar',
      sameAs: [contactDetails.linkedin],
    },
    ...(datePublished ? { datePublished } : {}),
    ...(category ? { articleSection: category } : {}),
  };
}
