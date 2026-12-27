import { useCallback, useMemo, useRef, useState } from 'react';
import Icon from '../components/Icon.jsx';
import { useI18n } from '../i18n/index.jsx';
import { storyHtml } from './story.js';
import { LAB_TEXT } from './labs/strings.js';
import { CriteriaLab, DatasetLab, FeedLab, NextWordLab, OrderLab, PixelsLab, ProfileLab, ProjectLab, PromptLab, RobotLab, SortLab } from './labs/labs.jsx';
import { ClusterLab, NeuronLab, NoiseLab, RewardLab, ThresholdLab } from './labs/labs2.jsx';
import { AnonLab, BpeLab, DescentLab, FairLab, FitLab, TempLab } from './labs/labs3.jsx';
import DrawLab from './labs/DrawLab.jsx';

const LABS = { sort: SortLab, order: OrderLab, robot: RobotLab, draw: DrawLab, dataset: DatasetLab, nextword: NextWordLab, pixels: PixelsLab, criteria: CriteriaLab, prompt: PromptLab, profile: ProfileLab, feed: FeedLab, project: ProjectLab, neuron: NeuronLab, threshold: ThresholdLab, cluster: ClusterLab, reward: RewardLab, noise: NoiseLab, descent: DescentLab, fit: FitLab, bpe: BpeLab, temp: TempLab, fair: FairLab, anon: AnonLab };

// Interaktiv mashq: matn + mashqning o'zi. Mashq tugaganda finish() chaqiriladi.
export default function LabLesson({ lesson, onComplete }) {
  const { lang } = useI18n();
  const s = LAB_TEXT[lang] || LAB_TEXT.uz;
  const [finished, setFinished] = useState(false);
  const sent = useRef(false);
  const html = useMemo(() => storyHtml(lesson.body), [lesson.body]);
  const finish = useCallback((result = {}) => {
    setFinished(true);
    if (!sent.current) { sent.current = true; onComplete(result); }
  }, [onComplete]);
  const Lab = LABS[lesson.kind];

  return (
    <div>
      <article className="prose-lx" dangerouslySetInnerHTML={{ __html: html }} />
      <div className="card mt-6 p-4 sm:p-6"><Lab config={lesson.config} finish={finish} s={s} id={lesson.id} /></div>
      <div aria-live="polite">
        {finished && (
          <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
            <div className="flex items-center gap-2 font-semibold"><Icon name="checkCircle" className="h-5 w-5" />{s.finished}</div>
            {lesson.config.after && <p className="mt-2 leading-6">{lesson.config.after}</p>}
          </div>
        )}
      </div>
    </div>
  );
}
