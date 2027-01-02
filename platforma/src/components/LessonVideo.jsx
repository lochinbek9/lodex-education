import Icon from './Icon.jsx';
import { useI18n } from '../i18n/index.jsx';

// Darsning videosi: public/video dagi <slug>.mp4, muqovasi (.jpg) va subtitri (.vtt)
export default function LessonVideo({ slug, seconds }) {
  const { t } = useI18n();
  if (!seconds) return null;
  const file = `/video/${slug}`;
  return (
    <section className="mb-8" aria-labelledby="video-dars">
      <h2 id="video-dars" className="flex items-center gap-2 font-semibold text-ink">
        <Icon name="play" className="h-4 w-4 text-brand-700" />{t('docs.video')}
        <span className="text-sm font-normal text-ink-mute">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}</span>
      </h2>
      <video className="mt-3 aspect-video w-full rounded-xl border border-slate-200 bg-black" controls playsInline preload="none" poster={`${file}.jpg`} src={`${file}.mp4`}>
        <track kind="captions" srcLang="uz" label="O'zbekcha" src={`${file}.vtt`} />
      </video>
    </section>
  );
}
