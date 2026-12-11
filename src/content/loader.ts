import type { ApprovalStatus, ClinicalEnvelope } from './types';

export interface ResolvedDataset<TItem, TMeta = Record<string, unknown>> {
  available: boolean;
  isDraft: boolean;
  items: TItem[];
  metadata: Omit<ClinicalEnvelope<TItem, TMeta>, 'items'>;
}

export interface ResolveOptions {
  isProd?: boolean;
}

export function resolveClinicalDataset<
  TItem extends { status: ApprovalStatus },
  TMeta = Record<string, unknown>,
>(
  envelope: ClinicalEnvelope<TItem, TMeta>,
  options?: ResolveOptions
): ResolvedDataset<TItem, TMeta> {
  const isProd = options?.isProd ?? import.meta.env.PROD;
  const { items, ...metadata } = envelope;

  if (isProd) {
    if (envelope.status !== 'approved') {
      return {
        available: false,
        isDraft: false,
        items: [],
        metadata,
      };
    }

    const approvedItems = items.filter((item) => item.status === 'approved');
    return {
      available: approvedItems.length > 0,
      isDraft: false,
      items: approvedItems,
      metadata,
    };
  }

  const hasDraftItems =
    envelope.status !== 'approved' || items.some((item) => item.status !== 'approved');

  return {
    available: items.length > 0,
    isDraft: hasDraftItems,
    items,
    metadata,
  };
}
