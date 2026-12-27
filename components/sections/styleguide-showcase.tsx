'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { styleguideContent } from '@/content/styleguide';

export function StyleguideShowcase() {
  const [checked, setChecked] = useState(true);
  const [channel, setChannel] = useState('telegram');
  const s = styleguideContent.componentsSection;

  return (
    <div className="space-y-12">
      {/* Form Controls, Tooltip, Sheet, Toast */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card tone="cream" radius="panel">
          <CardHeader>
            <CardTitle>{s.controlsHeading}</CardTitle>
            <CardDescription>
              Interactive Radix primitives styled with Mendly tokens.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="sg-email">Email input</Label>
              <Input
                id="sg-email"
                type="email"
                placeholder={s.inputPlaceholder}
                className="rounded-[16px]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="sg-channel">Messaging channel</Label>
              <Select value={channel} onValueChange={setChannel}>
                <SelectTrigger id="sg-channel">
                  <SelectValue placeholder={s.selectPlaceholder} />
                </SelectTrigger>
                <SelectContent>
                  {s.selectOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <Checkbox
                id="sg-approval"
                checked={checked}
                onCheckedChange={(value) => setChecked(value === true)}
              />
              <Label htmlFor="sg-approval" className="cursor-pointer font-normal text-[#224F3B]">
                {s.checkboxLabel}
              </Label>
            </div>
          </CardContent>
          <CardFooter className="flex flex-wrap gap-3">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button type="button" variant="outline">
                  {s.tooltipTrigger}
                </Button>
              </TooltipTrigger>
              <TooltipContent>{s.tooltipBody}</TooltipContent>
            </Tooltip>

            <Sheet>
              <SheetTrigger asChild>
                <Button type="button" variant="solid">
                  {s.sheetTrigger}
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader>
                  <SheetTitle>{s.sheetTitle}</SheetTitle>
                  <SheetDescription>{s.sheetDescription}</SheetDescription>
                </SheetHeader>
                <div className="mt-6 rounded-[16px] border border-[#0E2A20]/12 bg-[#FFFFFF] p-4 text-sm text-[#224F3B]">
                  Selected channel: <span className="font-medium text-[#0E2A20]">{channel}</span>
                </div>
              </SheetContent>
            </Sheet>

            <Button
              type="button"
              variant="link"
              onClick={() => toast.success(s.toastMessage)}
            >
              {s.toastTrigger}
            </Button>
          </CardFooter>
        </Card>

        {/* Tabs + Accordion */}
        <div className="space-y-6">
          <Tabs defaultValue="listings" className="w-full">
            <TabsList>
              {s.tabsItems.map((item) => (
                <TabsTrigger key={item.value} value={item.value}>
                  {item.label}
                </TabsTrigger>
              ))}
            </TabsList>
            {s.tabsItems.map((item) => (
              <TabsContent key={item.value} value={item.value}>
                {item.body}
              </TabsContent>
            ))}
          </Tabs>

          <Card tone="cream" radius="card">
            <CardContent className="p-6">
              <Accordion type="single" collapsible>
                {s.accordionItems.map((item) => (
                  <AccordionItem key={item.id} value={item.id} tone="cream">
                    <AccordionTrigger tone="cream">{item.q}</AccordionTrigger>
                    <AccordionContent tone="cream">{item.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Table */}
      <Table>
        <TableCaption>{s.tableCaption}</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Component</TableHead>
            <TableHead>Variant / Radius</TableHead>
            <TableHead>Surface</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {s.tableRows.map((row) => (
            <TableRow key={row.component}>
              <TableCell className="font-medium text-[#0E2A20]">
                {row.component}
              </TableCell>
              <TableCell>{row.variant}</TableCell>
              <TableCell>{row.surface}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
