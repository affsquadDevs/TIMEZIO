const meetingExamples: Record<string, { heading: string; paragraphs: string[] }> = {
  'new-york-to-london': {
    heading: 'Fit the whole call inside the overlap',
    paragraphs: [
      'On Wednesday, 15 July 2026, 11:30–12:15 in New York is 16:30–17:15 in London. The start fits a 09:00–17:00 working day in both cities, but the last 15 minutes run past London’s closing time.',
      'For a 45-minute review with a 17:00 London cutoff, move the start to 11:15 New York time (16:15 London time). Check both the start and end on your own meeting date in the Planner, especially if one team has a firm cutoff.',
    ],
  },
  'san-francisco-to-berlin': {
    heading: 'Check whether an early start buys enough time',
    paragraphs: [
      'On Wednesday, 15 July 2026, an 08:30 start in San Francisco lands at 17:30 in Berlin. On Monday, 26 October 2026, the same San Francisco start lands at 16:30 in Berlin because Berlin has already changed clocks and San Francisco has yet to do so.',
      'If Berlin must finish by 17:00 and San Francisco can start at 08:30, a 30-minute call fits on the October date. On the July date, it takes a 07:30 San Francisco start to finish by 17:00 Berlin time. Use the actual date and agreed working hours before deciding who needs to make an exception.',
    ],
  },
  'sydney-to-new-york': {
    heading: 'Keep Monday morning off the other team’s Sunday',
    paragraphs: [
      'Monday, 19 January 2026 at 09:00 in Sydney is Sunday, 18 January at 17:00 in New York. If a team reserves weekends, that makes the Monday Sydney slot unsuitable even when the clock time looks reasonable.',
      'Trying Tuesday, 20 January at 09:00 Sydney time moves the call to Monday, 19 January at 17:00 in New York. That solves the weekend conflict and still needs agreement from anyone whose workday ends at 17:00.',
    ],
  },
  'los-angeles-to-tokyo': {
    heading: 'Move a Friday handoff before it becomes a Saturday call',
    paragraphs: [
      'Friday, 16 January 2026 at 16:30 in Los Angeles is Saturday, 17 January at 09:30 in Tokyo. Moving the Los Angeles start back one hour puts Tokyo at 08:30 on the same Saturday.',
      'If Friday morning in Tokyo is the target, try Thursday, 15 January at 16:30 in Los Angeles. That lands at 09:30 Friday in Tokyo. Put both local dates in the handoff so the person preparing it knows which day their deadline falls on.',
    ],
  },
  'toronto-to-singapore': {
    heading: 'See who absorbs Toronto’s seasonal clock change',
    paragraphs: [
      '08:00 in Toronto is 21:00 in Singapore on Thursday, 15 January 2026 and 20:00 on Wednesday, 15 July 2026. Singapore’s clocks stay fixed while Toronto changes offset.',
      'If the Singapore team can start at 20:00 but has a 20:30 cutoff, a 30-minute call needs a 07:00 Toronto start on the January date and 08:00 on the July date. If 07:00 is too early, ask Singapore about a later finish or send a written update for feedback the following morning.',
    ],
  },
};

export function getMeetingExample(pair: string) {
  return Object.hasOwn(meetingExamples, pair) ? meetingExamples[pair] : undefined;
}
