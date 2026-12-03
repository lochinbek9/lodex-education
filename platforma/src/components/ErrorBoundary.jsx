import { Component } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/index.jsx';
import Icon from './Icon.jsx';

// Sahifa ichidagi xato butun saytni oq ekranga aylantirmasligi uchun.
// Layout uni har bir sahifa atrofiga qo'yadi va manzil o'zgarganda (key) qayta tiklaydi.
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('Sahifada xato:', error, info?.componentStack);
  }

  render() {
    return this.state.error ? <CrashMessage /> : this.props.children;
  }
}

function CrashMessage() {
  const { t } = useI18n();
  return (
    <div className="container-lx flex flex-col items-center py-24 text-center" role="alert">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600"><Icon name="bulb" className="h-7 w-7" /></div>
      <h1 className="mt-5 text-2xl font-bold">{t('crash.title')}</h1>
      <p className="mt-2 max-w-md text-ink-mute">{t('crash.text')}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button className="btn-primary" onClick={() => window.location.reload()}><Icon name="refresh" className="h-4 w-4" />{t('crash.reload')}</button>
        <Link to="/" className="btn-secondary"><Icon name="arrowLeft" className="h-4 w-4" />{t('crash.home')}</Link>
      </div>
    </div>
  );
}
