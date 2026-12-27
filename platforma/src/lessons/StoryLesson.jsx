import { useMemo } from 'react';
import Icon from '../components/Icon.jsx';
import { useI18n } from '../i18n/index.jsx';
import { storyHtml } from './story.js';

export default function StoryLesson({ lesson, done, onComplete, busy }) {
  const { t } = useI18n();
  const html = useMemo(() => storyHtml(lesson.body), [lesson.body]);
  return (
    <div>
      <article className="prose-lx" dangerouslySetInnerHTML={{ __html: html }} />
      {!done && (
        <div className="mt-10 flex justify-end border-t border-slate-100 pt-6">
          <button className="btn-primary" onClick={() => onComplete({})} disabled={busy}><Icon name="check" className="h-4 w-4" />{t('text.readDone')}</button>
        </div>
      )}
    </div>
  );
}
