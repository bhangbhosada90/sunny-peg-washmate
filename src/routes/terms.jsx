import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/landing/LegalPage";

const title = "Terms of Service — WashMate";
const description = "The terms that will apply to laundry businesses using WashMate.";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalPage title="Terms of Service">
      <p>
        WashMate is not open to the public yet. Our full terms of service will be published on this
        page before the product launches.
      </p>
    </LegalPage>
  );
}
