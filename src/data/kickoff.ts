// Facts about the kickoff meeting, used by the teaser on the landing page and by /kickoff/.
export const kickoff = {
  title: 'The Questions Ahead: Towards a Community Agenda for AI in Fundamental Physics',
  dates: '2–4 March 2027',
  venue: 'CERN',
  // Event page on Indico: registration, accommodation and practical information.
  indicoUrl: 'https://indico.cern.ch/event/1764086/',
  registrationPeriod: '4 January – 15 February 2027',
  fee: 'There is no registration fee.',
  keyDates: [
    { date: 'Monday 4 January 2027', text: 'Registration opens' },
    { date: 'Tuesday 12 January 2027', text: 'Deadline to ask for financial support (decisions by Tuesday 19 January)' },
    { date: 'Wednesday 27 January 2027', text: 'CERN Hotel rooms are held for participants until this date' },
    { date: 'Monday 15 February 2027', text: 'Registration deadline' },
    { date: 'Tuesday 2 – Thursday 4 March 2027', text: 'Kickoff meeting at CERN' },
  ],
  soc: ['Thea Aarrestad', 'James Alvey', 'Caterina Doglioni', 'Ik Siong Heng', 'Andreas Ipp', 'Verena Kain', 'Judith Katzy', 'Melissa Lopez', 'Christoph Weniger', 'Gabrijela Zaharijas'],
  // Set to false once the committee is complete.
  socOpen: false,
  loc: ['Verena Kain', 'Christoph Weniger'],
};
