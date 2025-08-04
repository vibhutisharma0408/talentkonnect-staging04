import { t } from './i18n';

export default function CopyDictionaryPage() {
  return (
    <main className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{t('home.title')}</h1>
      <p className="text-gray-700">{t('home.description')}</p>
    </main>
  );
}
