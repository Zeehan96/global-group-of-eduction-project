export default function sitemap() {
  const baseUrl = 'https://www.globalgroupofeducation.com';

  const staticPages = [
    { url: baseUrl, priority: 1.0, changeFrequency: 'weekly' },
    { url: `${baseUrl}/about-us`, priority: 0.9, changeFrequency: 'monthly' },
    { url: `${baseUrl}/contact-us`, priority: 0.9, changeFrequency: 'monthly' },
    { url: `${baseUrl}/faq`, priority: 0.7, changeFrequency: 'monthly' },
    { url: `${baseUrl}/all-universities`, priority: 0.8, changeFrequency: 'weekly' },
    { url: `${baseUrl}/study-in-uk`, priority: 0.8, changeFrequency: 'monthly' },
    { url: `${baseUrl}/study-in-canada`, priority: 0.8, changeFrequency: 'monthly' },
    { url: `${baseUrl}/study-in-australia`, priority: 0.8, changeFrequency: 'monthly' },
    { url: `${baseUrl}/study-in-usa`, priority: 0.8, changeFrequency: 'monthly' },
    { url: `${baseUrl}/study-in-europe`, priority: 0.8, changeFrequency: 'monthly' },
    { url: `${baseUrl}/study-in-new-zealand`, priority: 0.8, changeFrequency: 'monthly' },
    { url: `${baseUrl}/privacy`, priority: 0.3, changeFrequency: 'yearly' },
    { url: `${baseUrl}/terms`, priority: 0.3, changeFrequency: 'yearly' },
    { url: `${baseUrl}/cookies`, priority: 0.3, changeFrequency: 'yearly' },
  ];

  return staticPages.map((page) => ({
    url: page.url,
    lastModified: new Date(),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
