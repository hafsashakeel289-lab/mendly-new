import { homeContent } from '@/content/home';
import { homeFaqContent } from '@/content/home-sections';
import { pricingContent } from '@/content/pricing';
import { trustContent } from '@/content/trust';

export type FaqGroupName =
  | 'Product'
  | 'Computer access'
  | 'Pricing'
  | 'Data'
  | 'Compliance';

export interface GroupedFaqItem {
  id: string;
  group: FaqGroupName;
  question: string;
  answer: string;
}

/**
 * Strictly derived from existing copy in content/home.ts, content/home-sections.ts,
 * content/pricing.ts, and content/trust.ts. No invented answers.
 */
export function getGroupedFaqItems(): GroupedFaqItem[] {
  const computerPillar = trustContent.pillars.find((p) => p.id === 'computer-access');
  const dataPillar = trustContent.pillars.find((p) => p.id === 'your-data');
  const messagingPillar = trustContent.pillars.find((p) => p.id === 'messaging-and-calls');

  const productItems: GroupedFaqItem[] = [
    ...homeContent.faq.items
      .filter((item) => item.id !== 'computer-on')
      .map((item) => ({
        id: `product-${item.id}`,
        group: 'Product' as const,
        question: item.question,
        answer: item.answer,
      })),
    {
      id: 'product-approvals',
      group: 'Product',
      question: homeContent.controlGate.heading,
      answer: homeContent.controlGate.pillars
        .map((p) => `${p.title}: ${p.description}`)
        .join(' '),
    },
  ];

  const computerOn = homeContent.faq.items.find((item) => item.id === 'computer-on');
  const computerItems: GroupedFaqItem[] = [
    ...(computerOn
      ? [
          {
            id: `computer-${computerOn.id}`,
            group: 'Computer access' as const,
            question: computerOn.question,
            answer: computerOn.answer,
          },
        ]
      : []),
    {
      id: 'computer-how-it-works',
      group: 'Computer access',
      question: homeContent.computer.heading,
      answer: homeContent.computer.body,
    },
    ...(computerPillar
      ? [
          {
            id: 'computer-controls',
            group: 'Computer access' as const,
            question: computerPillar.heading,
            answer: computerPillar.points.join(' '),
          },
        ]
      : []),
  ];

  const pricingItems: GroupedFaqItem[] = [
    ...pricingContent.questions.items.map((item) => ({
      id: `pricing-${item.id}`,
      group: 'Pricing' as const,
      question: item.question,
      answer: item.answer,
    })),
    {
      id: 'pricing-trial',
      group: 'Pricing',
      question: 'How does the free trial and setup fee work?',
      answer: `${pricingContent.subheading} ${pricingContent.trialNote}`,
    },
  ];

  const dataItems: GroupedFaqItem[] = dataPillar
    ? [
        {
          id: 'data-workspace',
          group: 'Data',
          question: dataPillar.heading,
          answer: [
            ...dataPillar.points,
            ...(dataPillar.placeholderNote ? [dataPillar.placeholderNote] : []),
          ].join(' '),
        },
      ]
    : [];

  const complianceItems: GroupedFaqItem[] = messagingPillar
    ? [
        {
          id: 'compliance-messaging',
          group: 'Compliance',
          question: messagingPillar.heading,
          answer: messagingPillar.points.join(' '),
        },
      ]
    : [];

  const baseItems: GroupedFaqItem[] = [
    ...productItems,
    ...computerItems,
    ...pricingItems,
    ...dataItems,
    ...complianceItems,
  ];

  const existingQuestions = new Set(
    baseItems.map((item) => item.question.trim().toLowerCase()),
  );

  const mapToGroup = (id: string, category?: string): FaqGroupName => {
    if (category === 'Plans' || id === 'free-trial' || id === 'setup-fee') {
      return 'Pricing';
    }
    if (id === 'computer-safety' || id === 'computer-on') {
      return 'Computer access';
    }
    if (id === 'client-data-private') {
      return 'Data';
    }
    if (id === 'compliance-responsibility') {
      return 'Compliance';
    }
    return 'Product';
  };

  const extraHomeFaqItems: GroupedFaqItem[] = [
    ...homeFaqContent.mainItems,
    ...homeFaqContent.moreItems,
  ]
    .filter((item) => !existingQuestions.has(item.question.trim().toLowerCase()))
    .map((item) => ({
      id: `home-faq-${item.id}`,
      group: mapToGroup(item.id, item.category),
      question: item.question,
      answer: item.linkLabel
        ? `${item.answer} ${item.linkLabel}`
        : item.answer,
    }));

  return [...baseItems, ...extraHomeFaqItems];
}
