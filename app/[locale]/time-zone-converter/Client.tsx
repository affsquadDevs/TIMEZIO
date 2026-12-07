'use client';

import { AppShell } from '@/components/layout/AppShell';
import { useTranslations } from 'next-intl';
import ui from '@/components/ui/ui.module.css';

export default function TimeZoneConverterClient() {
  const t = useTranslations('ui.converter');
  return (
    <AppShell
      defaultTab="explore"
      heading={t('heading')}
      description={t('description')}
      article={
        <>
          <h2 className={ui.title}>{t('guideHeading')}</h2>
          <p style={{ margin: '8px 0 12px' }}>{t('guideLive')}</p>
          <p>{t('guideDate')}</p>
        </>
      }
      ctas={[
        { href: '/compare', label: t('compareCta') },
        { href: '/planner', label: t('plannerCta') },
      ]}
    />
  );
}


