import personalDetails from '../../content/personalDetails.js';
import { useLocale } from '../../i18n/useLocale.js';
import DetailList from '../../ui/DetailList.jsx';
import Disclosure from '../../ui/Disclosure.jsx';
import ExternalLink from '../../ui/ExternalLink.jsx';
import { displayUrl } from '../shared/displayUrl.js';
import { formatMonthPeriod } from '../shared/formatPeriod.js';

// Progressive disclosure: contact data and education stay one click away.
export default function AboutDetails() {
  const { uiText, content } = useLocale();
  const texts = uiText.about;
  const { profile } = content;
  const { education } = personalDetails;
  const newTabHint = uiText.common.opensInNewTab;

  const contactDetails = [
    { key: 'location', label: texts.locationLabel, value: profile.location },
    { key: 'work-model', label: texts.workModelLabel, value: profile.workModel },
    {
      key: 'email',
      label: texts.emailLabel,
      value: <a href={`mailto:${personalDetails.email}`}>{personalDetails.email}</a>,
    },
    {
      key: 'linkedin',
      label: texts.linkedinLabel,
      value: (
        <ExternalLink href={personalDetails.linkedinUrl} newTabHint={newTabHint}>
          {displayUrl(personalDetails.linkedinUrl)}
        </ExternalLink>
      ),
    },
    {
      key: 'github',
      label: texts.githubLabel,
      value: (
        <ExternalLink href={personalDetails.githubUrl} newTabHint={newTabHint}>
          {displayUrl(personalDetails.githubUrl)}
        </ExternalLink>
      ),
    },
  ];

  const educationDetails = [
    {
      key: 'education',
      label: texts.educationLabel,
      value: `${profile.degree} — ${education.institution}, ${education.city} · ${formatMonthPeriod(education.start, education.end)}`,
    },
    {
      key: 'languages',
      label: texts.languagesLabel,
      value: profile.languages.map((entry) => `${entry.language}: ${entry.level}`).join(' · '),
    },
  ];

  return (
    <>
      <Disclosure summary={texts.personalDetailsHeading}>
        <DetailList details={contactDetails} />
      </Disclosure>
      <Disclosure summary={texts.educationHeading}>
        <DetailList details={educationDetails} />
      </Disclosure>
    </>
  );
}
