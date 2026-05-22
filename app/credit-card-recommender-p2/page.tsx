import { Metadata } from "next";
import { FinanceChatOfferwall } from "@/components/finance/finance-chat-offerwall";
import { CREDIT_CARD_QUIZ_P2_QUESTIONS } from "@/lib/credit-card-quiz-p2-config";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title:
    "We've discovered a few cards that unlock remarkable boundaries for you | Top Finanzas US",
  description:
    "Find the perfect credit card tailored to your needs with our smart assistant. Select the options that suit you best.",
  keywords:
    "credit cards US, credit card recommender, card comparison USA, cashback, rewards, points, no annual fee, 0% APR",
};

const REDIRECT_URL = "http://redirect.topfinanzas.com/experiment_chat_top_1";

export default function CreditCardRecommenderP2Page() {
  return (
    <FinanceChatOfferwall
      botName="Linda"
      greeting="Let's match you with the right card."
      questions={CREDIT_CARD_QUIZ_P2_QUESTIONS}
      theme="blue"
      successMessage="Excellent matches ready for you! I am redirecting you right now..."
      ctaButtonText="View Recommendations"
      ctaSecondaryText="Tap above to see your matches."
      redirectTo={REDIRECT_URL}
      adStepIndex={1} // Inject ad after first question
      finalAction="auto-redirect"
      redirectTypingDelayMs={800}
    />
  );
}
