import type { ServiceFaqCategory, ServiceFaqItem } from '../data/atlobData';

export type FaqFilterCategory = 'todas' | ServiceFaqCategory;

export function filterServiceFaqs(
  items: readonly ServiceFaqItem[],
  category: FaqFilterCategory
): ServiceFaqItem[] {
  if (category === 'todas') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}

export function toggleAccordionId(
  currentOpenId: string | null,
  targetId: string
): string | null {
  return currentOpenId === targetId ? null : targetId;
}
