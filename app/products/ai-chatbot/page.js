// /products/ai-chatbot/ — the RealtorBot address used in the content file (B2B card 5).
// It shows the RealtorBot service page. The canonical stays on /services/realtorbot-ai-sales-assistant/,
// so search engines treat the two addresses as one page.
import ServicePage, { generateMetadata as serviceMetadata } from '../../services/[slug]/page';

const params = Promise.resolve({ slug: 'realtorbot-ai-sales-assistant' });

export function generateMetadata() {
  return serviceMetadata({ params });
}

export default function RealtorBotProductPage() {
  return <ServicePage params={params} />;
}
