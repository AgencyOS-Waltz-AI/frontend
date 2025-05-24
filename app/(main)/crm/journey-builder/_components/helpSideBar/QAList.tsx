"use client";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { Minus, Plus } from 'lucide-react';
import { faqItems } from '../../_constants/faqItems';
import { useState, useEffect } from 'react';

interface QAListProps {
  searchQuery: string;
}

// Helper function to highlight matching text
const highlightText = (text: string, query: string) => {
  if (!query) return text;

  const parts = text.split(new RegExp(`(${query})`, 'gi'));
  return parts.map((part, i) =>
    part.toLowerCase() === query.toLowerCase() ?
      <span key={i} className="bg-yellow-200">{part}</span> :
      part
  );
};

// Helper function to check if an FAQ item matches the search query
const matchesSearch = (faq: typeof faqItems[0], query: string) => {
  if (!query) return true;

  const searchLower = query.toLowerCase();
  return (
    faq.title.toLowerCase().includes(searchLower) ||
    faq.description.toLowerCase().includes(searchLower) ||
    faq.points?.some(point =>
      point.title.toLowerCase().includes(searchLower) ||
      point.description?.toLowerCase().includes(searchLower) ||
      point.subdescription?.title?.toLowerCase().includes(searchLower) ||
      point.subdescription?.description?.toLowerCase().includes(searchLower) ||
      point.points?.some(subPoint =>
        subPoint.title?.toLowerCase().includes(searchLower) ||
        subPoint.description?.toLowerCase().includes(searchLower)
      )
    ) ||
    faq.steps?.some(step => step.toLowerCase().includes(searchLower)) ||
    faq.summary?.toLowerCase().includes(searchLower)
  );
};

function QAList({ searchQuery }: QAListProps) {
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const filteredFaqs = faqItems.filter(faq => matchesSearch(faq, searchQuery));

  useEffect(() => {
    if (searchQuery) {
      const matchingItems = faqItems
        .filter(faq => matchesSearch(faq, searchQuery))
        .map(faq => faq.title);
      setExpandedItems(matchingItems);
    } else {
      setExpandedItems([]);
    }
  }, [searchQuery]);

  if (filteredFaqs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-gray-500">
        No FAQ items found matching &quot;{searchQuery}&quot;
      </div>
    );
  }

  return (
    <div className="w-full space-y-2" role="region" aria-label="FAQ Section">
      <Accordion
        type="multiple"
        value={expandedItems}
        onValueChange={setExpandedItems}
        className="w-full"
      >
        {faqItems.map((faq, id) => (
          <AccordionItem
            key={id}
            value={faq.title}
            className={`border-none ${!matchesSearch(faq, searchQuery) ? 'hidden' : ''}`}
          >
            <AccordionTrigger
              hideChevronDown
              className="flex justify-between px-4 py-3 hover:no-underline [&[data-state=open]>span>.plus]:hidden [&[data-state=closed]>span>.minus]:hidden [&[data-state=closed]]:border-b [&[data-state=closed]]:border-gray-300 pb-4"
            >
              <h3 className={`text-left font-inter text-lg leading-6 text-neutral-800 tracking-normal ${faq.titleStyle || 'font-semibold'}`}>
                {highlightText(faq.title, searchQuery)}
              </h3>
              <span className="ml-0 text-gray-600" aria-hidden="true">
                <Plus className="plus h-4 w-4 data-[state=closed] data-[state=open]:hidden" />
                <Minus className="minus h-4 w-4" />
              </span>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <p className={`text-gray-700 text-base ${faq.descriptionStyle || ''}`}>{highlightText(faq.description, searchQuery)}</p>
              {faq.subDescription && faq.subDescription.length > 0 && (
                <div className="mt-4 space-y-4">
                  {faq.subDescription.map((sub, subId) => (
                    <div key={subId} className="rounded-lg">
                      <p className={`text-gray-700 text-lg ${sub.titleStyle || ''}`}>{highlightText(sub.title, searchQuery)}</p>
                      <p className={`text-gray-600 pt-2 text-base ${sub.descriptionStyle || ''}`}>{highlightText(sub.description, searchQuery)}</p>
                    </div>
                  ))}
                </div>
              )}
              {faq.points?.length > 0 && (
                <div className="bg-slate-100 p-4 rounded-lg mt-4">
                  <ul className="space-y-4 pl-2">
                    {faq.points?.map((point, pointId) => (
                      <li key={pointId} className={`text-gray-700 text-base ${point.isBulletPoint ? 'list-disc pl-2' : ''}`}>
                        <div>
                          {point.title && (
                            <span className={point.titleStyle || ''}>
                              {highlightText(point.title, searchQuery)}
                            </span>
                          )}
                          {point.description && (
                            <span className={`${point.title ? 'ml-2' : ''} text-gray-600 text-base ${point.descriptionStyle || ''}`}>
                              {highlightText(point.description, searchQuery)}
                            </span>
                          )}
                        </div>
                        {point.points && point.points.length > 0 && (
                          <ul className="mt-2 space-y-2 pl-2 text-base">
                            {point.points.map((subPoint, subPointId) => (
                              <li key={subPointId} className={`text-gray-700  ${subPoint.descriptionStyle ? 'text-sm' : 'text-base'} ${subPoint.isBulletPoint ? 'list-disc' : ''}`}>
                                {subPoint.title && (
                                  <span className={subPoint.titleStyle || ''}>
                                    {highlightText(subPoint.title, searchQuery)}
                                  </span>
                                )}
                                {subPoint.description && (
                                  <span className={`${subPoint.title ? 'ml-2' : ''} text-gray-600 ${subPoint.descriptionStyle || ''}`}>
                                    {highlightText(subPoint.description, searchQuery)}
                                  </span>
                                )}
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {faq.steps && faq.steps.length > 0 && (
                <ol className="list-decimal pl-8 space-y-2 mt-4 bg-slate-100 p-4 rounded-lg text-base">
                  {faq.steps.map((step, idx) => (
                    <li key={idx} className="text-gray-700 text-base">
                      {highlightText(step, searchQuery)}
                    </li>
                  ))}
                </ol>
              )}
              {faq.summary && (
                <p className={`mt-4 text-gray-700 text-base ${faq.summaryStyle || ''}`}>
                  {highlightText(faq.summary, searchQuery)}
                </p>
              )}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

export default QAList;