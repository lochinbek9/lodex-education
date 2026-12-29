import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/index.jsx';
import Icon from './Icon.jsx';

// Yo'nalishning qo'shimcha vositasi: darslik, kitoblar yoki simulyator
export default function TrackExtra({ item, className }) {
  const { t } = useI18n();
  const body = <><Icon name={item.to ? 'book' : 'play'} className="h-4 w-4 shrink-0" />{t(item.label)}</>;
  return item.to ? <Link to={item.to} className={className}>{body}</Link> : <a href={item.href} className={className}>{body}</a>;
}
