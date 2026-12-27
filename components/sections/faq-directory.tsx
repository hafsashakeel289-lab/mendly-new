'use client';

import { useMemo, useState } from 'react';
import { ChevronDown, Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { FaqPageContent } from '@/content/pages';
import type { GroupedFaqItem } from '@/lib/faq-items';

interface FaqDirectoryProps {
  content: FaqPageContent;
  items: GroupedFaqItem[];
}

export function FaqDirectory({ content, items }: FaqDirectoryProps) {
  const [query, setQuery] = useState('');

  const filteredByGroup = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const matches = normalized
      ? items.filter(
          (item) =>
            item.question.toLowerCase().includes(normalized) ||
            item.answer.toLowerCase().includes(normalized) ||
            item.group.toLowerCase().includes(normalized),
        )
      : items;

    return content.groupOrder
      .map((group) => ({
        group,
        items: matches.filter((item) => item.group === group),
      }))
      .filter((entry) => entry.items.length > 0);
  }, [content.groupOrder, items, query]);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-12 rounded-[20px] border border-[#0E2A20]/14 bg-[#FFFFFF] p-5 shadow-[var(--shadow-soft-sm)]">
        <Label htmlFor="faq-search" className="text-sm font-medium text-[#0E2A20]">
          {content.searchLabel}
        </Label>
        <div className="relative mt-2.5 flex items-center">
          <Search
            className="pointer-events-none absolute left-4 h-4 w-4 text-[#224F3B]"
            aria-hidden="true"
          />
          <Input
            id="faq-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={content.searchPlaceholder}
            className="h-12 rounded-[14px] bg-[#F9F4EE] pl-11 pr-11 text-[#0E2A20]"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={content.clearLabel}
              className="absolute right-3 inline-flex h-8 w-8 items-center justify-center rounded-full text-[#224F3B] transition-colors hover:bg-[#DCE5DA] hover:text-[#0E2A20]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>

      {filteredByGroup.length === 0 ? (
        <p className="rounded-[20px] border border-[#0E2A20]/12 bg-[#FFFFFF] p-8 text-center text-sm text-[#224F3B]">
          {content.emptyText}
        </p>
      ) : (
        <div className="space-y-12">
          {filteredByGroup.map(({ group, items: groupItems }) => (
            <section key={group} aria-labelledby={`faq-group-${group.replace(/\s+/g, '-').toLowerCase()}`}>
              <h2
                id={`faq-group-${group.replace(/\s+/g, '-').toLowerCase()}`}
                className="font-[family-name:var(--font-poppins)] text-[length:var(--text-h3)] font-semibold text-[#0E2A20]"
              >
                {group}
              </h2>

              <div className="mt-5 divide-y divide-[#0E2A20]/14 rounded-[20px] border border-[#0E2A20]/12 bg-[#FFFFFF] px-6 shadow-[var(--shadow-soft-sm)]">
                {groupItems.map((item) => (
                  <details key={item.id} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-[family-name:var(--font-poppins)] text-base font-medium text-[#0E2A20] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EFB748] [&::-webkit-details-marker]:hidden">
                      <span>{item.question}</span>
                      <ChevronDown
                        className="h-5 w-5 shrink-0 text-[#224F3B] transition-transform duration-200 group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="mt-3 max-w-[64ch] text-sm leading-relaxed text-[#224F3B]">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
