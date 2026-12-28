'use client';

import { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import {
  CalendarCheck,
  FolderLock,
  Gauge,
  Globe,
  Laptop,
  ListChecks,
  MessageCircle,
  MessageSquareOff,
  PenTool,
  Plug,
  Plus,
  Receipt,
  RefreshCw,
  Scale,
  Search,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import {
  gsap,
  registerGsapPlugins,
  useGSAP,
} from '@/components/motion/gsap-register';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import type {
  FaqDialogCategory,
  FaqIconKey,
  HomeFaqContent,
  HomeFaqItem,
} from '@/content/home-sections';

interface HomeFaqSectionProps {
  content: HomeFaqContent;
}

function FaqItemIcon({
  iconKey,
  className,
}: {
  iconKey: FaqIconKey;
  className?: string;
}) {
  const props = {
    'aria-hidden': true as const,
    strokeWidth: 1.8,
    className,
  };

  switch (iconKey) {
    case 'message-off':
      return <MessageSquareOff {...props} />;
    case 'folder-lock':
      return <FolderLock {...props} />;
    case 'laptop':
      return <Laptop {...props} />;
    case 'calendar-check':
      return <CalendarCheck {...props} />;
    case 'receipt':
      return <Receipt {...props} />;
    case 'plug':
      return <Plug {...props} />;
    case 'message-circle':
      return <MessageCircle {...props} />;
    case 'pen-tool':
      return <PenTool {...props} />;
    case 'list-checks':
      return <ListChecks {...props} />;
    case 'smartphone':
      return <Smartphone {...props} />;
    case 'globe':
      return <Globe {...props} />;
    case 'gauge':
      return <Gauge {...props} />;
    case 'refresh-cw':
      return <RefreshCw {...props} />;
    case 'scale':
      return <Scale {...props} />;
    case 'shield-check':
      return <ShieldCheck {...props} />;
  }
}

interface StyledFaqAccordionProps {
  items: HomeFaqItem[];
  openValue: string;
  onValueChange: (value: string) => void;
  compact?: boolean;
  animatedRows?: boolean;
}

function StyledFaqAccordion({
  items,
  openValue,
  onValueChange,
  compact = false,
  animatedRows = false,
}: StyledFaqAccordionProps) {
  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      value={openValue}
      onValueChange={onValueChange}
      className={cn(
        'flex flex-col',
        compact ? 'gap-2.5' : 'gap-2.5 [@media(max-height:749px)]:gap-2',
      )}
    >
      {items.map((item) => {
        const isOpen = openValue === item.id;
        return (
          <AccordionPrimitive.Item
            key={item.id}
            value={item.id}
            data-faq-row={animatedRows ? '' : undefined}
            className={cn(
              'overflow-hidden rounded-[16px] border transition-[background-color,border-color,box-shadow,color] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
              isOpen
                ? 'border-[#14362A] bg-[#14362A] text-[#F9F4EE] shadow-[0_14px_34px_-14px_rgba(14,42,32,0.45)]'
                : 'border-[#0E2A20]/10 bg-[#FFFFFF] text-[#0E2A20] shadow-[var(--shadow-soft-sm)] hover:border-[#224F3B]/30',
            )}
          >
            <AccordionPrimitive.Header className="flex">
              <AccordionPrimitive.Trigger
                className={cn(
                  'group flex w-full items-center justify-between gap-4 px-5 text-left transition-colors duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#EFB748] motion-reduce:transition-none sm:px-6',
                  compact
                    ? 'min-h-[60px] py-3.5'
                    : 'min-h-[64px] py-4 [@media(max-height:749px)]:min-h-[54px] [@media(max-height:749px)]:py-2.5',
                )}
              >
                <span className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                  <span
                    className={cn(
                      'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none [@media(max-height:749px)]:h-8 [@media(max-height:749px)]:w-8',
                      isOpen
                        ? 'bg-[#EFB748]/14 text-[#EFB748]'
                        : 'bg-[#DCE5DA]/65 text-[#224F3B]',
                    )}
                  >
                    <FaqItemIcon
                      iconKey={item.iconKey}
                      className="h-[18px] w-[18px] [@media(max-height:749px)]:h-4 [@media(max-height:749px)]:w-4"
                    />
                  </span>
                  <span
                    className={cn(
                      'font-[family-name:var(--font-poppins)] font-bold leading-[1.3] tracking-[-0.01em] transition-colors duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                      compact
                        ? 'text-[16px]'
                        : 'text-[16px] sm:text-[17px] [@media(max-height:749px)]:text-[15.5px]',
                      isOpen ? 'text-[#F9F4EE]' : 'text-[#0E2A20]',
                    )}
                  >
                    {item.question}
                  </span>
                </span>

                <Plus
                  aria-hidden="true"
                  strokeWidth={2}
                  className={cn(
                    'h-5 w-5 shrink-0 transition-[transform,color] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                    isOpen
                      ? 'rotate-45 text-[#EFB748]'
                      : 'rotate-0 text-[#224F3B]',
                  )}
                />
              </AccordionPrimitive.Trigger>
            </AccordionPrimitive.Header>

            {/* Kept mounted in DOM so every answer is present in server-rendered HTML for SEO. */}
            <AccordionPrimitive.Content
              forceMount
              aria-hidden={!isOpen}
              inert={!isOpen}
              className={cn(
                'grid transition-[grid-template-rows,opacity] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
              )}
            >
              <div className="min-h-0 overflow-hidden">
                <p
                  className={cn(
                    'pl-[68px] pr-6 text-[14.5px] leading-[1.6] text-[#DCE5DA]/90 sm:pl-[76px] sm:pr-12 sm:text-[15px]',
                    compact
                      ? 'pb-4'
                      : 'pb-5 [@media(max-height:749px)]:pb-3.5 [@media(max-height:749px)]:text-[14px] [@media(max-height:749px)]:leading-[1.5]',
                  )}
                >
                  {item.answer}
                  {item.linkLabel && item.linkHref ? (
                    <>
                      {' '}
                      <Link
                        href={item.linkHref}
                        className="font-medium text-[#EFB748] underline underline-offset-4 hover:text-[#f4c668] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748]"
                      >
                        {item.linkLabel}
                      </Link>
                    </>
                  ) : null}
                </p>
              </div>
            </AccordionPrimitive.Content>
          </AccordionPrimitive.Item>
        );
      })}
    </AccordionPrimitive.Root>
  );
}

export function HomeFaqSection({ content }: HomeFaqSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const [mainOpen, setMainOpen] = useState<string>(
    content.mainItems[0]?.id ?? '',
  );
  const [dialogOpen, setDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'All' | FaqDialogCategory>('All');
  const [dialogOpenItem, setDialogOpenItem] = useState<string>(
    content.moreItems[0]?.id ?? '',
  );

  const filteredMoreItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return content.moreItems.filter((item) => {
      const matchesTab = activeTab === 'All' || item.category === activeTab;
      if (!matchesTab) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        (item.category?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [activeTab, content.moreItems, searchQuery]);

  // Entrance: rows fade up in turn when section enters view.
  useGSAP(
    () => {
      registerGsapPlugins();
      const section = sectionRef.current;
      if (!section || prefersReduced) return;

      const rows = section.querySelectorAll<HTMLElement>('[data-faq-row]');
      if (rows.length === 0) return;

      const tween = gsap.from(rows, {
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          once: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    },
    { scope: sectionRef, dependencies: [prefersReduced] },
  );

  return (
    <section
      ref={sectionRef}
      id="faq"
      aria-labelledby="faq-heading"
      className="relative flex min-h-[calc(100svh-72px)] scroll-mt-[72px] flex-col items-center justify-center overflow-x-clip bg-[#F9F4EE] px-5 pb-24 pt-12 text-[#0E2A20] sm:min-h-[calc(100svh-76px)] sm:scroll-mt-[76px] sm:px-8 lg:pb-12 lg:pt-10 [@media(max-height:749px)]:py-4"
    >
      <div className="mx-auto grid w-full max-w-[1100px] grid-cols-1 gap-8 lg:grid-cols-[35%_minmax(0,1fr)] lg:grid-rows-[auto_auto] lg:items-center lg:gap-x-12 lg:gap-y-7 [@media(max-height:749px)]:gap-y-5">
        {/* Left column (top on mobile) */}
        <div className="order-1 lg:col-start-1 lg:row-start-1 lg:self-end">
          <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-[#224F3B] [@media(max-height:749px)]:text-[11px]">
            {content.eyebrow}
          </p>
          <h2
            id="faq-heading"
            className="mt-2.5 font-[family-name:var(--font-poppins)] text-[clamp(30px,3.4vw,44px)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#0E2A20] [@media(max-height:749px)]:mt-1.5 [@media(max-height:749px)]:text-[clamp(28px,3vw,36px)]"
          >
            {content.heading}
          </h2>
          <p className="mt-3 max-w-[30ch] text-[15px] leading-[1.6] text-[#224F3B] [@media(max-height:749px)]:mt-2 [@media(max-height:749px)]:text-[14px]">
            {content.subheading}
          </p>
        </div>

        {/* Right column: six large question rows */}
        <div className="order-2 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
          <StyledFaqAccordion
            items={content.mainItems}
            openValue={mainOpen}
            onValueChange={setMainOpen}
            animatedRows
          />
        </div>

        {/* Actions: under heading on desktop (left column), below questions on mobile */}
        <div className="order-3 flex flex-col items-start gap-3.5 lg:col-start-1 lg:row-start-2 lg:self-start [@media(max-height:749px)]:gap-2.5">
          <Dialog
            open={dialogOpen}
            onOpenChange={(nextOpen) => {
              setDialogOpen(nextOpen);
              if (nextOpen && !dialogOpenItem && content.moreItems[0]) {
                setDialogOpenItem(content.moreItems[0].id);
              }
            }}
          >
            <DialogTrigger asChild>
              <Button
                type="button"
                variant="dark"
                size="lg"
                className="w-full rounded-full sm:w-auto"
              >
                {content.moreButtonLabel}
              </Button>
            </DialogTrigger>

            <DialogContent
              closeLabel="Close more questions"
              className="inset-0 flex h-[100dvh] w-screen max-w-none translate-x-0 translate-y-0 flex-col gap-0 overflow-hidden rounded-none border-0 bg-[#F9F4EE] p-0 text-[#0E2A20] shadow-2xl data-[state=open]:zoom-in-[0.97] data-[state=closed]:zoom-out-[0.97] sm:inset-auto sm:left-1/2 sm:top-1/2 sm:h-auto sm:max-h-[85svh] sm:w-[calc(100%-2rem)] sm:max-w-[800px] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-[24px] sm:border sm:border-[#0E2A20]/15"
            >
              {/* Fixed dialog header: title, search, tabs */}
              <div className="shrink-0 border-b border-[#0E2A20]/12 bg-[#F9F4EE] px-5 pb-4 pt-6 sm:px-7 sm:pt-7">
                <div className="pr-10">
                  <DialogTitle className="font-[family-name:var(--font-poppins)] text-[22px] font-semibold tracking-[-0.02em] text-[#0E2A20] sm:text-[24px]">
                    {content.dialogTitle}
                  </DialogTitle>
                  <DialogDescription className="mt-1.5 text-[14px] text-[#224F3B]">
                    {content.dialogDescription}
                  </DialogDescription>
                </div>

                {/* Search box */}
                <div className="relative mt-4">
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#224F3B]"
                  />
                  <Input
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder={content.searchPlaceholder}
                    aria-label={content.searchPlaceholder}
                    className="h-11 rounded-[14px] border-[#0E2A20]/16 bg-[#FFFFFF] pl-10 pr-10 text-[14.5px] text-[#0E2A20]"
                  />
                  {searchQuery ? (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label={content.searchClearLabel}
                      className="absolute right-2.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[#224F3B] transition-colors hover:bg-[#DCE5DA] hover:text-[#0E2A20] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748]"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : null}
                </div>

                {/* Category tabs */}
                <Tabs
                  value={activeTab}
                  onValueChange={(value) => {
                    setActiveTab(value as 'All' | FaqDialogCategory);
                  }}
                  className="mt-3.5"
                >
                  <TabsList
                    aria-label="Filter questions by topic"
                    className="w-full justify-start overflow-x-auto rounded-[14px] bg-[#DCE5DA]/75 p-1 sm:w-auto"
                  >
                    {content.tabs.map((tab) => (
                      <TabsTrigger
                        key={tab}
                        value={tab}
                        className="min-h-[34px] rounded-[10px] px-3.5 py-1.5 text-[13px] data-[state=active]:bg-[#14362A]"
                      >
                        {tab}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </Tabs>
              </div>

              {/* Scrollable dialog body */}
              <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-7">
                {filteredMoreItems.length === 0 ? (
                  <div className="rounded-[16px] border border-[#0E2A20]/12 bg-[#FFFFFF] px-6 py-10 text-center text-[15px] text-[#224F3B]">
                    {content.emptyPrefix}{' '}
                    <Link
                      href={content.emptyLinkHref}
                      className="font-semibold text-[#14362A] underline underline-offset-4 hover:text-[#224F3B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748]"
                    >
                      {content.emptyLinkLabel}
                    </Link>
                  </div>
                ) : (
                  <StyledFaqAccordion
                    items={filteredMoreItems}
                    openValue={dialogOpenItem}
                    onValueChange={setDialogOpenItem}
                    compact
                  />
                )}
              </div>

              {/* Dialog footer link to /faq */}
              <div className="shrink-0 border-t border-[#0E2A20]/12 bg-[#F9F4EE] px-5 py-3.5 sm:px-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={content.fullFaqLinkHref}
                    className="text-[13.5px] font-medium text-[#224F3B] underline underline-offset-4 hover:text-[#0E2A20] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748]"
                  >
                    {content.fullFaqLinkLabel}
                  </Link>
                  <Link
                    href={content.trialLinkHref}
                    className="text-[13.5px] font-semibold text-[#14362A] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748]"
                  >
                    {content.trialLinkLabel}
                  </Link>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Link
            href={content.trialLinkHref}
            className="ml-1 inline-flex items-center text-[14px] font-medium text-[#224F3B] underline underline-offset-4 transition-colors hover:text-[#0E2A20] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EFB748]"
          >
            {content.trialLinkLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
