import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Leds Concept Lighting handles information from enquiries, WhatsApp chats and our social channels.",
  alternates: { canonical: "/privacy" },
};

const S: [string, string][] = [
  ["Who we are", "Leds Concept Lighting (\"Leds Concept\", \"we\") runs ledsconcept.com, WhatsApp +91 96396 33366 and our social media and YouTube channels."],
  ["What we collect", "Details you send us: name, email, phone, company and message from our contact form; your WhatsApp name, number and messages (an automated assistant may reply first); project details such as venue size, location, drawings and photos; and basic technical and ad data from our hosting provider and platforms like Meta."],
  ["How we use it", "To reply to enquiries, prepare concepts and quotes, deliver projects, follow up on enquiries you started, and improve our ads and posts. We do not sell personal information."],
  ["Sharing", "Only with providers that help us run the business: website hosting, our enquiry database, WhatsApp and our chat assistant provider, Meta, Google and YouTube, or where the law requires."],
  ["YouTube API Services", "We use YouTube API Services to upload and manage videos on our own YouTube channel, read comments on our videos and view our channel analytics. We access only our own channel's data. See the YouTube Terms of Service (youtube.com/t/terms) and Google Privacy Policy (policies.google.com/privacy). Access granted to our app can be revoked at myaccount.google.com/connections."],
  ["Retention", "We keep enquiry and project information as long as needed to serve your project and meet legal and accounting needs. You can ask us to delete it sooner."],
  ["Your choices", "Ask us what we hold, to correct or delete it, or reply \"stop\" on WhatsApp to stop messages."],
  ["Contact", "WhatsApp +91 96396 33366 or our contact page. We may update this policy; the date below shows the latest version."],
];

export default function PrivacyPage() {
  return (
    <div className="container-page max-w-3xl py-14 md:py-24">
      <h1 className="font-display text-3xl sm:text-5xl">Privacy Policy</h1>
      {S.map(([t, d]) => (
        <section key={t} className="mt-8">
          <h2 className="font-display text-xl text-white">{t}</h2>
          <p className="mt-2 text-white/75">{d}</p>
        </section>
      ))}
      <p className="mt-10 text-sm text-white/50">Last updated: 25 December 2026</p>
    </div>
  );
}
