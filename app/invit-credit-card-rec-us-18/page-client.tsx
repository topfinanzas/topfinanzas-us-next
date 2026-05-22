"use client";

import { useCallback, useState } from "react";

import FinanceOfferwallDirect from "@/lib/offerwall-for-finance-direct";
import OfferwallPageShell from "@/components/finance/offerwall-page-shell";
import TopAdsQuizIdStamper from "@/components/finance/topads-quiz-id-stamper";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const TARGET_URL = "https://redirect.topfinanzas.com/experimento_test_3";

type MatchBadgeTone = "green" | "blue" | "amber";

interface MatchCard {
  id: string;
  badge: string;
  badgeTone: MatchBadgeTone;
  title: string;
  bullets: string[];
}

const MATCH_CARDS: MatchCard[] = [
  {
    id: "secured-card",
    badge: "Easiest approval",
    badgeTone: "green",
    title: "Secured Card - Approval Without Credit History",
    bullets: [
      "Approval even with no credit history",
      "Refundable security deposit",
      "Reports to all 3 credit bureaus",
    ],
  },
  {
    id: "unsecured-card",
    badge: "No deposit",
    badgeTone: "blue",
    title: "Unsecured Card for Bad Credit",
    bullets: [
      "No security deposit required",
      "Designed for scores under 580",
      "Fast online decision",
    ],
  },
  {
    id: "credit-builder-card",
    badge: "Rebuilds score fastest",
    badgeTone: "green",
    title: "Credit Builder Card",
    bullets: [
      "Builds credit with every on-time payment",
      "Soft check to pre-qualify",
      "Reports to all 3 credit bureaus",
    ],
  },
  {
    id: "retail-card",
    badge: "High approval odds",
    badgeTone: "amber",
    title: "Retail Card for Bad Credit",
    bullets: [
      "Easier approval than major cards",
      "Great for everyday shopping",
      "Build credit while you spend",
    ],
  },
  {
    id: "readers-pick",
    badge: "Most popular",
    badgeTone: "blue",
    title: "Reader's Pick - Most Requested",
    bullets: [
      "Most-requested card by our readers",
      "No annual fee option available",
      "Soft check to see if you pre-qualify",
    ],
  },
];

const FAQ_ITEMS = [
  {
    id: "faq-bad-credit-card",
    question: "Can I get a credit card with bad credit?",
    answer:
      "Yes. Secured cards, credit-builder cards and some unsecured cards are designed for scores under 580. Approval is never guaranteed, but the cards above are the ones most likely to fit a lower-credit profile.",
  },
  {
    id: "faq-secured-vs-unsecured",
    question: "What's the difference between a secured and unsecured card?",
    answer:
      "A secured card requires a refundable deposit that usually sets your limit - it's the easiest to be approved for. An unsecured card has no deposit, but approval standards are slightly higher.",
  },
  {
    id: "faq-score-timing",
    question: "How fast can a credit card rebuild my score?",
    answer:
      "With on-time payments and low balances, many people see movement within 3 to 6 months. Cards that report to all 3 bureaus tend to help fastest.",
  },
] as const;

const badgeToneClasses: Record<MatchBadgeTone, string> = {
  green: "bg-[#ecfdf5] text-[#16a34a]",
  blue: "bg-[#eff6ff] text-[#0056b3]",
  amber: "bg-[#fffbeb] text-[#b45309]",
};

function openTargetInCurrentTab() {
  window.open(TARGET_URL, "_self");
}

function AdPlaceholder({ slotId }: { slotId: "av_top" | "av_content_2" }) {
  return (
    <div className="shadow-sm">
      <p className="text-center text-[9px] font-medium uppercase tracking-[0.14em] text-[#9aa1ab]">
        Advertisement
      </p>
      <div
        id={slotId}
        suppressHydrationWarning
        data-actview=""
        data-actview-slot="square"
        data-actview-size="square"
        className="flex min-h-[250px] items-center justify-center rounded-[10px] border border-dashed border-[#c4c9d0] bg-[repeating-linear-gradient(45deg,#fafbfc,#fafbfc_10px,#f1f3f5_10px,#f1f3f5_20px)] px-3 text-center text-[11px] font-semibold text-[#9aa1ab]"
      >
        GAM Ad Slot {slotId === "av_top" ? "#1" : "#2"} - 300x250
      </div>
    </div>
  );
}

export default function BadCreditLandingPage() {
  const [exploredIds, setExploredIds] = useState<string[]>([]);

  const handleCardClick = useCallback((cardId: string) => {
    setExploredIds((currentIds) => {
      if (currentIds.includes(cardId)) {
        return currentIds;
      }

      return [...currentIds, cardId];
    });

    window.setTimeout(() => {
      openTargetInCurrentTab();
    }, 350);
  }, []);

  const progressCount = exploredIds.length;
  const progressWidth = `${(progressCount / MATCH_CARDS.length) * 100}%`;

  return (
    <>
      <OfferwallPageShell>
        <div className="min-h-screen bg-[#eef0f3]">
          <Header />

          <main className="px-4 py-6 md:px-6 md:py-8">
            <div className="mx-auto w-full max-w-[600px] overflow-hidden rounded-[28px] bg-white shadow-[0_0_40px_rgba(0,0,0,0.08)]">
              <section className="border-b border-[#e5e7eb] px-[22px] py-7 text-center">
                <h1 className="text-[25px] font-bold leading-[1.25] tracking-[-0.01em] text-[#1a2b3c] md:text-[34px]">
                  Good news - here are{" "}
                  <span className="text-[#16a34a]">5 cards</span> for your
                  credit profile
                </h1>
                <p className="mt-[10px] text-[14px] text-[#6b7280] md:text-[15px]">
                  Cards selected for people rebuilding or building credit.
                  Compare them all - it&apos;s free.
                </p>

                <div className="mt-[14px] inline-flex items-center gap-[6px] rounded-full border border-[#bbf7d0] bg-[#ecfdf5] px-3 py-1.5 text-[12px] font-semibold text-[#16a34a]">
                  <span className="h-[7px] w-[7px] rounded-full bg-[#22c55e]" />
                  Your profile: Poor credit - Wants approval
                </div>
              </section>

              <section className="flex flex-wrap justify-center gap-x-[14px] gap-y-[6px] border-b border-[#e5e7eb] bg-[#f9fafb] px-[18px] py-3">
                {[
                  "Soft check only",
                  "No impact on your credit score",
                  "Always free to compare",
                ].map((item) => (
                  <span
                    key={item}
                    className="flex items-center gap-[5px] text-[11px] font-medium text-[#6b7280]"
                  >
                    <span className="text-[13px] font-bold text-[#22c55e]">
                      ✓
                    </span>
                    {item}
                  </span>
                ))}
              </section>

              <section className="px-[22px] pb-1 pt-4">
                <div className="mb-[6px] flex items-center justify-between text-[12px] font-semibold text-[#1a2b3c]">
                  <span>Your matches explored</span>
                  <span className="text-[#16a34a]">
                    {progressCount} of {MATCH_CARDS.length}
                  </span>
                </div>

                <div
                  aria-valuemax={MATCH_CARDS.length}
                  aria-valuemin={0}
                  aria-valuenow={progressCount}
                  aria-label="Match exploration progress"
                  className="h-[7px] overflow-hidden rounded-full bg-[#e5e7eb]"
                  role="progressbar"
                >
                  <div
                    className="h-full rounded-full bg-[#22c55e] transition-all duration-300"
                    style={{ width: progressWidth }}
                  />
                </div>
              </section>

              <section className="mx-[22px] my-[18px]">
                <AdPlaceholder slotId="av_top" />
              </section>

              <section className="px-[22px] pb-1 pt-[14px]">
                <h2 className="text-[16px] font-bold text-[#1a2b3c] md:text-[18px]">
                  Your 5 best matches
                </h2>
              </section>

              <section className="flex flex-col gap-[14px] px-[22px] pb-1 pt-[6px]">
                {MATCH_CARDS.map((card) => {
                  const isViewed = exploredIds.includes(card.id);

                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => handleCardClick(card.id)}
                      aria-label={`Explore ${card.title}`}
                      className={cn(
                        "rounded-[16px] border bg-white p-4 text-left transition-colors duration-200",
                        isViewed
                          ? "border-[#bbf7d0] bg-[#f6fef9]"
                          : "border-[#e5e7eb] hover:border-[#cfd5dc]",
                      )}
                    >
                      <span
                        className={cn(
                          "mb-2 inline-block rounded-[6px] px-[9px] py-1 text-[10px] font-bold uppercase tracking-[0.04em]",
                          badgeToneClasses[card.badgeTone],
                        )}
                      >
                        {card.badge}
                      </span>

                      <h3 className="mb-2 text-[16px] font-bold text-[#1a2b3c] md:text-[18px]">
                        {card.title}
                      </h3>

                      <ul className="mb-[14px] space-y-[5px]">
                        {card.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2 text-[13px] text-[#222222] md:text-[14px]"
                          >
                            <span className="mt-0.5 text-[14px] font-bold text-[#22c55e]">
                              ✓
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <span
                        className={cn(
                          "block rounded-[16px] px-5 py-[13px] text-center text-[14px] font-semibold transition-colors",
                          isViewed
                            ? "border-[1.5px] border-[#3b82f6] bg-white text-[#0056b3]"
                            : "bg-[#3b82f6] text-white",
                        )}
                      >
                        See how to apply {"->"}
                      </span>

                      {isViewed && (
                        <span className="mt-[10px] flex items-center gap-[6px] text-[12px] font-semibold text-[#16a34a]">
                          ✓ Viewed - explore the others
                        </span>
                      )}
                    </button>
                  );
                })}
              </section>

              <section className="mx-[22px] my-4 rounded-[12px] bg-[#eff6ff] px-4 py-[14px] text-center text-[13px] font-medium text-[#0056b3] md:text-[14px]">
                Not sure which one fits? Tap each card to see how to apply -
                comparing is free and won&apos;t affect your score.
              </section>

              <section className="mx-[22px] my-[18px]">
                <AdPlaceholder slotId="av_content_2" />
              </section>

              <section className="px-[22px] pb-1 pt-0">
                <button
                  type="button"
                  onClick={openTargetInCurrentTab}
                  className="block w-full rounded-[16px] border-[1.5px] border-[#3b82f6] bg-white px-[13px] py-[13px] text-[14px] font-semibold text-[#0056b3]"
                >
                  See 3 more cards for bad credit
                </button>
              </section>

              <section className="px-[22px] pb-2 pt-4">
                <h2 className="text-[16px] font-bold text-[#1a2b3c] md:text-[18px]">
                  Common questions
                </h2>
              </section>

              <section className="px-[22px] pb-2">
                <Accordion type="single" collapsible className="w-full">
                  {FAQ_ITEMS.map((item) => (
                    <AccordionItem key={item.id} value={item.id}>
                      <AccordionTrigger className="py-[15px] pr-0 text-left text-[14px] font-semibold text-[#1a2b3c] hover:no-underline">
                        {item.question}
                      </AccordionTrigger>
                      <AccordionContent className="pb-[15px] pt-0 text-[13px] leading-6 text-[#6b7280]">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </section>

              <section className="mx-[22px] mb-5 mt-5 rounded-[14px] border border-[#e5e7eb] px-[18px] py-[22px] text-center shadow-[0_4px_18px_rgba(0,0,0,0.05)]">
                <p className="text-[11px] font-bold tracking-[0.04em] text-[#dc2626]">
                  🔔 MOST REQUESTED
                </p>
                <h2 className="mt-[6px] text-[17px] font-bold text-[#1a2b3c] md:text-[20px]">
                  Top Card for Bad Credit
                </h2>
                <p className="mb-[14px] mt-1 text-[12px] text-[#6b7280] md:text-[13px]">
                  The card our bad-credit readers check most often. See if it
                  fits you.
                </p>
                <div className="mx-auto max-w-[240px]">
                  <button
                    type="button"
                    onClick={openTargetInCurrentTab}
                    className="block w-full rounded-[16px] bg-[#3b82f6] px-5 py-[13px] text-[14px] font-semibold text-white"
                  >
                    See how to apply {"->"}
                  </button>
                </div>
              </section>

              <section className="mx-[22px] mb-[14px] mt-[18px] rounded-r-[8px] rounded-l-none border-l-4 border-[#0056b3] bg-[#f9fafb] px-4 py-[14px]">
                <h3 className="mb-1 text-[14px] font-bold text-[#1a2b3c] md:text-[15px]">
                  Still building your score?
                </h3>
                <p className="text-[12px] text-[#6b7280] md:text-[13px]">
                  Explore our free resources on raising your credit score
                  without letting banks profit from your situation.
                </p>
              </section>
            </div>
          </main>

          <Footer />
        </div>
      </OfferwallPageShell>

      <FinanceOfferwallDirect
        themeColor="#10B981"
        loadingMessage="Fetching Credit Card Options 2026"
        skipAds={false}
      />
      <TopAdsQuizIdStamper journeyId="quiz-finance-cc-recommender-18" />
    </>
  );
}
