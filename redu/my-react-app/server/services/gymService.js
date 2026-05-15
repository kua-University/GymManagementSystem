const attendanceColors = ['#1d9e75', '#185fa5', '#1d9e75', '#534ab7', '#d85a30'];

export class GymService {
  constructor(memberRepository, classRepository) {
    this.memberRepository = memberRepository;
    this.classRepository = classRepository;
  }

  getDashboard() {
    const members = this.memberRepository.findAll();
    const classes = this.classRepository.findAll();
    const activeMembers = members.filter((member) => member.status === 'Active').length;
    const attendance = classes.slice(0, 5).map((gymClass, index) => ({
      label: gymClass.name.replace('Morning ', '').replace('Indoor ', '').split(' ')[0],
      pct: Math.round((gymClass.booked / gymClass.capacity) * 100),
      color: attendanceColors[index % attendanceColors.length],
    }));

    return {
      metrics: [
        { label: 'Active members', value: String(activeMembers), delta: '+34 this month', deltaUp: true },
        {
          label: "Today's check-ins",
          value: String(members.reduce((total, member) => total + member.checkins, 0)),
          delta: '+12 vs yesterday',
          deltaUp: true,
        },
        { label: 'Classes today', value: String(classes.length), delta: '3 upcoming' },
        { label: 'Monthly revenue', value: '$18,420', delta: '+8.2%', deltaUp: true },
      ],
      attendance,
    };
  }

  listMembers() {
    return this.memberRepository.findAll();
  }

  createMember(payload) {
    const name = String(payload.name ?? '').trim();
    if (!name) {
      throw new Error('Member name is required');
    }

    return this.memberRepository.create({
      name,
      initials: payload.initials || this.#initialsFor(name),
      plan: payload.plan || 'Basic',
      checkins: Number(payload.checkins ?? 0),
      expiry: payload.expiry || 'Dec 2026',
      status: payload.status || 'Pending',
    });
  }

  listClasses() {
    return this.classRepository.findAll();
  }

  #initialsFor(name) {
    return name
      .split(' ')
      .filter(Boolean)
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  }
}
