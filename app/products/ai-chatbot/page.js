// /products/ai-chatbot/ — the TalkTrack address used in the content file (B2B card 5).
// It shows the TalkTrack service page. The canonical stays on /services/talktrack-ai-sales-assistant/,
// so search engines treat the two addresses as one page.
import ServicePage, { generateMetadata as serviceMetadata } from '../../services/[slug]/page';

const params = Promise.resolve({ slug: 'talktrack-ai-sales-assistant' });

export function generateMetadata() {
  return serviceMetadata({ params });
}

export default function TalkTrackProductPage() {
  return <ServicePage params={params} />;
}
