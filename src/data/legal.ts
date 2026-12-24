/**
 * Company details, terms of service and privacy notice.
 * Change them here: the footer, /terms, /privacy and the data for Google all follow.
 * After changing the terms, update TERMS_DATE and remake the PDF (public/lfj-marketing-terms.pdf).
 */
export const COMPANY = {
  name: 'LFJ Marketing',
  legalForm: 'vof (Dutch general partnership)',
  city: 'Haarlem, the Netherlands',
  kvk: '42043034',
  /** VAT number (btw-id). Left empty until confirmed; it shows up everywhere once filled in. */
  vat: '',
  email: 'dylan@lfjmarketing.com',
  phone: '+31 6 38336326',
  phoneHref: 'tel:+31638336326',
};

export const TERMS_DATE = '24 December 2026';
export const TERMS_PDF = '/lfj-marketing-terms.pdf';

export interface LegalSection {
  title: string;
  /** Each entry is one numbered clause. */
  clauses: string[];
}

export const TERMS_INTRO =
  'These are the rules we work by, in plain language. They apply to every quote from us and every job we do.';

export const TERMS: LegalSection[] = [
  {
    title: 'Who these terms are for',
    clauses: [
      'These terms apply to all quotes, agreements and work between LFJ Marketing ("we") and the client ("you").',
      'We work for businesses and organisations. By accepting a quote you confirm that you are acting for one. If you turn out to be a consumer, the law gives you extra rights, and those always go before these terms.',
      'If a signed quote or contract says something different from these terms, the quote or contract wins. Your own terms do not apply unless we agree to that in writing. Email counts as in writing.',
      'If one part of these terms turns out not to be valid, the rest still applies.',
    ],
  },
  {
    title: 'Quotes and agreement',
    clauses: [
      'Our quotes are free and valid for 30 days, unless the quote says otherwise. Prices on our website are starting prices, not a binding offer.',
      'We have an agreement once you accept our quote in writing, or once we start at your request.',
      'The quote says what you get: the package, the number of videos, the platforms and anything extra.',
      'If you want something changed or added along the way, we tell you the price first. We only do the extra work once you say yes.',
    ],
  },
  {
    title: 'What we do',
    clauses: [
      'We do our work with care and skill. Marketing results depend on many things we do not control, so we do not guarantee a number of views, followers, leads or sales. Results from other clients are examples, not promises.',
      'Dates we give are our best estimate, unless we agree on a fixed deadline in writing. If we run late, we tell you, and you give us a reasonable extra time to finish.',
      'We may bring in others, such as an editor or a second camera. We stay responsible for the work.',
    ],
  },
  {
    title: 'What we need from you',
    clauses: [
      'You give us the information, access and feedback we need, on time. If we are waiting for you, our dates move along with it.',
      'You make sure we may film at the location, and that staff and others you put in front of the camera agree to being filmed and to the videos being published. For anyone under 16, a parent or guardian has to agree.',
      'You make sure we may use the logos, photos, music and texts you give us, and that what you tell us about your business is correct. If someone makes a claim against us because that was not so, you cover the reasonable costs.',
      'If you give us access to your accounts, they stay yours. We use that access only for the work.',
    ],
  },
  {
    title: 'Shoot days',
    clauses: [
      'You can move a shoot for free up to 48 hours before it starts.',
      'If you move or cancel later than that, we may charge the costs we have already made and the time we can no longer fill, up to the price of that shoot. We do not charge this if you could not help it, for example because of illness.',
      'If we have to cancel, we plan a new date with you as soon as possible, at no extra cost.',
    ],
  },
  {
    title: 'Feedback and revisions',
    clauses: [
      'Two revision rounds per video are included, unless the quote says otherwise. Extra rounds and rush work are billed separately, after we tell you the price.',
      'Nothing is posted until you approve it. Please send your feedback within 5 working days, so the planning still works.',
      'Once you have approved a video, text or page, you are responsible for what it says about your business, your products and your prices.',
    ],
  },
  {
    title: 'Websites',
    clauses: [
      'Websites are priced per project. The quote says which pages and features are included.',
      'Your domain name is yours. Costs from others, such as a domain, hosting or paid plug-ins, are not included unless the quote says so.',
      'If something we built does not work the way we agreed, tell us within 30 days after the site goes live and we fix it for free. This does not cover problems caused by changes made by you or by others.',
      'Updates and maintenance after that are only included if we agree on them.',
    ],
  },
  {
    title: 'AI tools and automation',
    clauses: [
      'We may use AI tools in our work. We check the result before you get it.',
      'AI call bots and automations can make mistakes. You check that the answers and settings we give them are right for your business, and you make sure your customers are told what the law says they must be told, such as that they are talking to an AI.',
    ],
  },
  {
    title: 'Prices and payment',
    clauses: [
      'Prices are in euros and exclude VAT, unless we say otherwise. We only charge VAT when the law says we have to.',
      'Monthly packages are billed once a month. You pay within 14 days of the invoice date, unless the invoice or quote gives a different term.',
      'If you pay late, you owe the statutory interest and the collection costs that Dutch law allows. A consumer first gets a free reminder with 14 days to still pay.',
      'If an invoice stays open after a reminder, we may pause the work until it is paid. We tell you before we do.',
      'If you disagree with an invoice, tell us within 14 days. You still pay the part you agree with.',
      'We may change the price of a monthly package. We tell you at least 30 days ahead, and you can cancel before the new price starts.',
    ],
  },
  {
    title: 'Length and cancelling',
    clauses: [
      'Monthly packages run from month to month. You and we can both cancel in writing with 30 days’ notice, without giving a reason.',
      'During the notice period the work and the payments carry on as normal. Work we have done and costs we have made for you are still paid.',
      'You and we can both stop right away if the other breaks an important agreement and does not fix it within 14 days after being told in writing, or goes bankrupt.',
    ],
  },
  {
    title: 'Who owns the work',
    clauses: [
      'We keep the copyright in what we make. Once you have paid for it, you may use the finished work for your own business, on your own channels and website and in your ads, worldwide and for as long as you like.',
      'You may shorten or resize the finished videos for that. Please ask us before you sell the work, let others use it or change it in another way.',
      'If you want the copyright itself, we can arrange that in a separate signed document.',
      'Raw footage, project files and unused ideas are not included, unless we agree on that.',
      'Music, fonts, stock images and software from others stay under the terms of their owners.',
      'We may show the finished work and your name in our portfolio and on our channels. If you would rather not, tell us and we leave it out.',
    ],
  },
  {
    title: 'Confidential information and personal data',
    clauses: [
      'We both keep confidential information about each other to ourselves, also after the work is done.',
      'We handle personal data the way the GDPR (AVG) asks. How we do that is in our privacy notice. If we handle personal data on your behalf, we make a separate data processing agreement with you.',
    ],
  },
  {
    title: 'If something goes wrong',
    clauses: [
      'If you are not happy with something, tell us as soon as you can, and give us a fair chance to fix it.',
      'If we are liable for damage, we pay for direct damage only, up to the amount you paid us for that job. For a monthly package that is the amount you paid over the last 6 months.',
      'We are not liable for indirect damage, such as lost profit, missed savings or damage to your reputation, or for what platforms like Instagram, TikTok or YouTube do, such as removing a post or blocking an account.',
      'These limits do not apply if the damage is caused by our intent or gross negligence, or where the law does not allow a limit.',
      'If something happens that neither of us can help, such as illness, a power cut or a government measure, the work moves to a later date. If that lasts longer than 60 days, you and we can both stop. You then only pay for what is already done.',
    ],
  },
  {
    title: 'Changes, law and disputes',
    clauses: [
      'We may change these terms. For running agreements we tell you at least 30 days ahead. If you do not agree with a change, you can cancel before it starts.',
      'Dutch law applies.',
      'If we cannot work it out together, the dispute goes to the competent court of the district of Noord-Holland, unless the law points to another court. A consumer has one month, after we refer to this clause, to choose the court that the law points to.',
    ],
  },
];

export const PRIVACY_INTRO =
  'This page says what we do with your personal data when you visit our website, contact us or work with us.';

export const PRIVACY: LegalSection[] = [
  {
    title: 'Who we are',
    clauses: [
      'LFJ Marketing is responsible for the personal data described here. Our contact details are at the top of this page. For any question about your data, email us.',
    ],
  },
  {
    title: 'What we use, and why',
    clauses: [
      'When you contact us by email, phone, WhatsApp or Instagram: your name, contact details, business and message. We use this to answer you and make you an offer (steps before an agreement, or our legitimate interest in answering you).',
      'When you become a client: your contact, contract and invoice details. We need these to do the work (the agreement) and to keep our books (a legal duty).',
      'When we film: video, photos and sound of people. We do that with their permission or because of an agreement with them.',
      'When you visit this website: technical data such as your IP address and browser. That is needed to show you the site and keep it safe (our legitimate interest).',
    ],
  },
  {
    title: 'The forms on this website',
    clauses: [
      'Our forms do not store anything on this website. They open your own email app with your answers filled in, and nothing reaches us until you press send there.',
    ],
  },
  {
    title: 'Cookies',
    clauses: ['This website does not place cookies and does not track you.'],
  },
  {
    title: 'Who else sees it',
    clauses: [
      'We do not sell your data. We share it only with services we need: Vercel (hosting of this website), Google (our email and the fonts on this website), WhatsApp and Instagram (if you contact us there), and our bookkeeping and the tax office where the law asks for it.',
      'Some of these companies are in the United States. They then rely on the EU–US Data Privacy Framework or on the standard contracts of the European Commission.',
    ],
  },
  {
    title: 'How long we keep it',
    clauses: [
      'Messages that do not lead to work: up to 1 year after our last contact.',
      'Invoices and what belongs to them: 7 years, because Dutch tax law asks for that.',
      'Videos and other work: as long as we need them for you or for our portfolio, or until someone withdraws their permission.',
    ],
  },
  {
    title: 'Your rights',
    clauses: [
      'You can ask us to show, correct, delete or send you your data, or to use less of it. You can also object, or withdraw permission you gave earlier. Email us and you get an answer within one month.',
      'Not happy with how we handle it? Tell us first, so we can fix it. You can also file a complaint with the Dutch Data Protection Authority (Autoriteit Persoonsgegevens), at autoriteitpersoonsgegevens.nl.',
    ],
  },
];
