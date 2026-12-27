import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/index.jsx';
import Icon from './Icon.jsx';

// Yo'nalishning qo'shimcha vositasi: Python darslik yoki simulyator
export default function TrackExtra({ track, className }) {
  const { t } = useI18n();
  if (!track.extra) return null;
  const body = <><Icon name={track.extra.to ? 'book' : 'play'} className="h-4 w-4 shrink-0" />{t(`tracks.${track.id}.extra`)}</>;
  return track.extra.to ? <Link to={track.extra.to} className={className}>{body}</Link> : <a href={track.extra.href} className={className}>{body}</a>;
}
