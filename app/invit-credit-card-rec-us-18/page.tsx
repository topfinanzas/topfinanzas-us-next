import type { Metadata } from "next";

import BadCreditLandingPage from "./page-client";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Your best bad-credit card matches | Top Finance US",
  description:
    "See five credit card matches for people building or rebuilding credit, with direct paths to continue in the current tab.",
};

export default function InvitCreditCardRecUS18Page() {
  return <BadCreditLandingPage />;
}
