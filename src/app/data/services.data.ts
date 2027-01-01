import { ServiceItem } from '../shared/models/service.model';

export const SERVICES: ServiceItem[] = [
  {
    slug: 'attendance',
    title: 'Attendance Management',
    tagline: 'Know who is in school, period by period.',
    availability: 'Student attendance in all plans · teacher location in Advanced and Premium',
    summary:
      'Teachers submit a register for each period from a ready class list. The office sees what is still pending, families of absent students are notified, and teachers check in with their own location.',
    seo: {
      title: 'School Attendance Management System',
      description:
        'Period-wise student attendance and teacher check-in by location for schools in Pakistan. Absent students’ families are notified in their portal.',
    },
    image: '/images/services/attendance.webp',
    imageAlt: 'Printed attendance sheet with ticked names and a green pen',
    chips: ['A register for every period', 'Families notified of absence'],
    overview: [
      'The timetable already knows which teacher has which class, so the register opens with the right students in it. The teacher marks present, absent or leave and submits it once.',
      'The office follows the day on one screen: submitted registers, pending ones and classes with low attendance. A mistake can be corrected by the admin, and the teacher who submitted the register stays on record.',
    ],
    features: [
      {
        title: 'Period registers',
        description: 'Present, absent or leave for each student, with a remark if needed.',
      },
      {
        title: 'Absence notification',
        description: 'The family sees it in the portal once a day, not for every period.',
      },
      {
        title: 'Teacher check-in',
        description: 'Time, late minutes and distance from the campus are saved.',
      },
      {
        title: 'Reports',
        description: 'Daily and monthly reports to download, including one for teachers.',
      },
    ],
    steps: [
      {
        title: 'Open the period',
        description: 'The teacher picks a class from the day’s timetable.',
      },
      {
        title: 'Submit the register',
        description: 'Everyone is marked and the register is sent once.',
      },
      {
        title: 'Family is notified',
        description: 'Absent students’ families see it in their portal.',
      },
      {
        title: 'Office reviews',
        description: 'Pending registers stand out and mistakes are corrected.',
      },
    ],
    benefits: [
      {
        role: 'Principals',
        description: 'The day’s attendance without waiting for a paper register.',
      },
      { role: 'Teachers', description: 'The class list is ready and nothing is added up by hand.' },
      { role: 'Parents', description: 'They learn about an absence the same day.' },
    ],
    screenAlt:
      'Attendance page of the admin with the day’s registers, pending registers and the absent students of a class',
    faqs: [
      {
        question: 'Can a teacher change a register after submitting it?',
        answer: 'No. A register is submitted once. After that only the admin can correct it.',
      },
      {
        question: 'What if a teacher checks in from outside the campus?',
        answer:
          'The teacher has to give a reason, and the admin accepts or rejects that check-in. The school sets the campus area itself.',
      },
    ],
  },
  {
    slug: 'fees',
    title: 'Fee Management',
    tagline: 'Vouchers in one click, and no doubt about who has paid.',
    availability: 'All plans · family portal and analytics in Advanced and Premium',
    summary:
      'Prepare the month’s vouchers for the whole school together. Discounts, extra charges, fines and earlier balances are added for you, and every payment is recorded with its date and method.',
    seo: {
      title: 'School Fee Management System in Pakistan',
      description:
        'School fee software for Pakistan: monthly vouchers in one click, part payments, fines, discounts, earlier balances, due date reminders and payment history.',
    },
    image: '/images/services/fees.webp',
    imageAlt: 'Person reviewing fee collection growth charts on a laptop',
    chips: ['Whole school in one click', 'Part payments supported'],
    overview: [
      'Each student has a monthly fee and, if you give one, a monthly discount. When you generate vouchers, the system adds the charges and fines of that month and anything left from earlier months.',
      'Parents pay the way they do now: cash, bank transfer, JazzCash or EasyPaisa. The office records the amount, in full or in part, and the family sees the new balance in their portal.',
    ],
    features: [
      {
        title: 'Monthly vouchers',
        description: 'For every student together, with your bank account printed on them.',
      },
      {
        title: 'Charges and fines',
        description: 'For the school, a class or one student, and removable with a reason.',
      },
      {
        title: 'Payment history',
        description: 'Every payment with date and method. A wrong one can be cancelled.',
      },
      {
        title: 'Due date reminders',
        description: 'Three days before, on the day, and one and seven days after.',
      },
    ],
    steps: [
      { title: 'Generate vouchers', description: 'Choose the month and create them together.' },
      { title: 'Families are notified', description: 'They open or download the voucher as PDF.' },
      { title: 'Record the payment', description: 'Full or part, with the way it was paid.' },
      { title: 'Follow up', description: 'Unpaid, part paid and overdue fees are one click away.' },
    ],
    benefits: [
      { role: 'Owners', description: 'Collected and pending amounts of the month at a glance.' },
      {
        role: 'Office staff',
        description: 'No vouchers to write and no balances to carry by hand.',
      },
      { role: 'Parents', description: 'The voucher and the payment history are on their phone.' },
    ],
    screenAlt:
      'Fees page of the admin with the month’s total, remaining amount and the payment status of each student',
    faqs: [
      {
        question: 'Can parents pay online in the portal?',
        answer: 'No. They pay the school directly and the office records the payment.',
      },
      {
        question: 'What happens to an unpaid balance?',
        answer: 'It is carried to the next voucher, so the family always sees one total.',
      },
    ],
  },
  {
    slug: 'exams',
    title: 'Exams and Results',
    tagline: 'From the date sheet to an approved result.',
    availability: 'All plans · family portal in Advanced and Premium',
    summary:
      'Create an exam, publish the date sheet and give each paper to a teacher. Marks are entered once, checked by the office and only then shown to students and parents.',
    seo: {
      title: 'School Exam and Result Management System',
      description:
        'Date sheets, marks entry, approval and published results for schools in Pakistan. Totals, grades and class positions are calculated for you.',
    },
    image: '/images/services/exams.webp',
    imageAlt: 'Student raising a hand in a busy classroom',
    chips: ['Approved before release', 'Grades worked out for you'],
    overview: [
      'Every paper has a date, a time, total marks, passing marks and a teacher. Teachers are told by email and in the portal, and they can enter marks only for their own papers.',
      'The office follows progress by class and subject. A submitted paper is approved or returned with a note, so families never see a mark that nobody has checked.',
    ],
    features: [
      {
        title: 'Date sheet',
        description: 'Published for each class and visible to teachers and families.',
      },
      {
        title: 'Marks entry',
        description: 'Marks, absent students and a remark, one paper at a time.',
      },
      {
        title: 'Approval',
        description: 'Approve a paper or send it back to the teacher for correction.',
      },
      {
        title: 'Results',
        description: 'Percentage, grade, class average and position for every student.',
      },
    ],
    steps: [
      { title: 'Create the exam', description: 'Set papers, dates and teachers, then publish.' },
      { title: 'Enter marks', description: 'Each teacher fills in and submits their own papers.' },
      { title: 'Approve', description: 'The office checks and approves, or returns a paper.' },
      {
        title: 'Families see it',
        description: 'The result appears in the portal with a notification.',
      },
    ],
    benefits: [
      { role: 'Principals', description: 'They see which papers are late and from whom.' },
      { role: 'Teachers', description: 'No totals, no grades and no copying into other sheets.' },
      { role: 'Parents', description: 'Each subject beside the class average, not just a number.' },
    ],
    screenAlt:
      'Exam result in the family portal with percentage, grade, class position and the marks of each subject',
    faqs: [
      {
        question: 'Can teachers see or change marks of other subjects?',
        answer: 'No. A teacher can enter marks only for the papers assigned to them.',
      },
      {
        question: 'When do parents see the result?',
        answer: 'Only after the office has approved the paper.',
      },
    ],
  },
  {
    slug: 'timetable',
    title: 'Timetable Management',
    tagline: 'One weekly plan for every class and teacher.',
    availability: 'All plans · family portal in Advanced and Premium',
    summary:
      'Build the week for each class with subjects, teachers and times. Teachers and students then see their own timetable, and attendance follows the same plan.',
    seo: {
      title: 'School Timetable Management System',
      description:
        'Create class timetables with subjects, teachers and times. Teachers and students see their own week, and changes are notified. For schools in Pakistan.',
    },
    image: '/images/services/timetable.webp',
    imageAlt: 'Smiling teacher sitting in front of a blackboard',
    chips: ['One plan for everyone', 'Changes are notified'],
    overview: [
      'The timetable is the base of the school day in SchoolCare360. Registers, substitutions and the day’s view of each teacher all come from it.',
      'When you change it, the teachers and students concerned are notified. Earlier weeks stay as they were, so old attendance still matches the timetable of that time.',
    ],
    features: [
      {
        title: 'Weekly plan by class',
        description: 'Subject, teacher, start and end for each period.',
      },
      {
        title: 'Own view for everyone',
        description: 'Teachers see their periods, students see their class.',
      },
      { title: 'Change notification', description: 'Sent only to the people a change concerns.' },
      {
        title: 'Search and export',
        description: 'Filter by class, teacher or day and download as CSV.',
      },
    ],
    steps: [
      { title: 'Choose a class', description: 'Start with its subjects and teachers.' },
      { title: 'Fill the week', description: 'Add the periods of each day.' },
      { title: 'Save', description: 'Teachers and students see it in their portal.' },
      { title: 'Teach and mark', description: 'Registers open from the same timetable.' },
    ],
    benefits: [
      { role: 'Office', description: 'One plan to change instead of copies on every wall.' },
      { role: 'Teachers', description: 'Today’s classes are the first thing they see.' },
      { role: 'Students', description: 'They know which books to pack for tomorrow.' },
    ],
    screenAlt: 'Weekly class timetable in the student portal with subjects, teachers and a break',
    faqs: [
      {
        question: 'Can parents see the timetable?',
        answer: 'Yes, in the family portal, which is part of the Advanced and Premium plans.',
      },
      {
        question: 'What happens when a teacher is away?',
        answer:
          'On the Premium plan a free teacher is found for each period. The timetable itself does not change.',
      },
    ],
  },
  {
    slug: 'performance',
    title: 'Student Performance',
    tagline: 'See who needs help while there is still time.',
    availability: 'For teachers and admins in all plans · family portal in Advanced and Premium',
    summary:
      'Attendance, exam results and teacher remarks of a student are on one page. Students who need attention are pointed out, so a conversation can start before the final exam.',
    seo: {
      title: 'Student Performance Tracking System',
      description:
        'Attendance, marks and teacher remarks of every student on one page. See which students need attention early. For schools in Pakistan.',
    },
    image: '/images/services/performance.webp',
    imageAlt: 'Students writing together at a school desk',
    chips: ['Attendance and marks together', 'Needs attention, pointed out'],
    overview: [
      'A student below 80% attendance or 50% average marks is shown as “Needs attention”. One with at least 90% attendance and 80% marks is shown as “Excelling”. Everyone else is on track.',
      'Teachers can add a remark to a student, and the family reads it in the portal beside the results.',
    ],
    features: [
      {
        title: 'One page per student',
        description: 'Attendance, exam results and remarks together.',
      },
      { title: 'Clear status', description: 'Needs attention, on track or excelling.' },
      {
        title: 'Teacher remarks',
        description: 'Written by the teacher and visible to the family.',
      },
      { title: 'Student list export', description: 'Download the list of your students as CSV.' },
    ],
    steps: [
      { title: 'Attendance adds up', description: 'From the registers teachers submit.' },
      { title: 'Results add up', description: 'From the papers the office approves.' },
      { title: 'Status appears', description: 'The list shows who needs attention.' },
      { title: 'Act on it', description: 'Add a remark or speak with the family.' },
    ],
    benefits: [
      { role: 'Principals', description: 'A common picture before a parent meeting.' },
      { role: 'Teachers', description: 'No separate notebook for weak students.' },
      { role: 'Parents', description: 'They know where their child stands during the year.' },
    ],
    screenAlt: 'Student page of a teacher with attendance, average marks and exam results',
    faqs: [
      {
        question: 'Who decides the status of a student?',
        answer:
          'The system does, from attendance and average marks, with the same rule for everyone.',
      },
      {
        question: 'Do parents see teacher remarks?',
        answer: 'Yes, with the results in the family portal.',
      },
    ],
  },
  {
    slug: 'communication',
    title: 'Parent Portal and Notifications',
    tagline: 'School news and every child in one login.',
    availability: 'Announcements in all plans · family portal in Advanced and Premium',
    summary:
      'Parents and students open one portal for timetable, attendance, fees, results and announcements. Notifications under the bell tell them when something is new.',
    seo: {
      title: 'Parent Portal and School Announcements',
      description:
        'A parent portal for schools in Pakistan: attendance, fees, results, timetable and announcements, with notifications and one login for all children.',
    },
    image: '/images/services/communication.webp',
    imageAlt: 'Father helping his son with homework at a table',
    chips: ['All children in one login', 'Notifications under the bell'],
    overview: [
      'The portal opens in the browser of any phone. A parent with more than one child in the school switches between them without signing in again.',
      'Announcements go out at once or at a time you choose, to everyone or to a chosen group. Teachers can write to their own classes.',
    ],
    features: [
      { title: 'Family portal', description: 'Timetable, attendance, fees, results and leaves.' },
      {
        title: 'Announcements',
        description: 'Now or scheduled, to everyone or to a chosen group.',
      },
      { title: 'Notifications', description: 'Each one opens the page it is about.' },
      { title: 'Switch child', description: 'One login for brothers and sisters.' },
    ],
    steps: [
      {
        title: 'Family gets a login',
        description: 'A welcome email is sent when a student is added.',
      },
      { title: 'School writes', description: 'Choose the audience and the time.' },
      { title: 'Bell shows it', description: 'The people concerned are notified.' },
      { title: 'Family opens it', description: 'One click leads to the right page.' },
    ],
    benefits: [
      { role: 'Office', description: 'Fewer calls about dates, dues and results.' },
      { role: 'Teachers', description: 'A message to the class without sharing a phone number.' },
      { role: 'Parents', description: 'One place to look instead of several groups.' },
    ],
    screenAlt:
      'Dashboard of the family portal with attendance, fee, next exam, timetable and announcements',
    faqs: [
      {
        question: 'Are messages sent on WhatsApp or SMS?',
        answer: 'No. Notifications appear under the bell in the portal.',
      },
      {
        question: 'Does a parent need an email address?',
        answer: 'Yes. It is used to sign in and to receive the one-time code.',
      },
    ],
  },
  {
    slug: 'leave',
    title: 'Leave Management',
    tagline: 'Ask online, get an answer online.',
    availability: 'Advanced and Premium',
    summary:
      'Teachers ask the admin for leave and students ask their class teacher. Every request has dates, a reason, a decision and a record.',
    seo: {
      title: 'School Leave Management System',
      description:
        'Online leave requests for teachers and students. The admin or class teacher approves or rejects, and the answer arrives as a notification.',
    },
    image: '/images/services/leave.webp',
    imageAlt: 'Teacher talking with students at a classroom table',
    chips: ['For teachers and students', 'Every decision on record'],
    overview: [
      'A teacher chooses sick, casual or other leave with dates and a reason, and the admin decides. A student’s request goes to the class teacher, who knows the child.',
      'The person who asked is notified of the answer, together with the remark. On the Premium plan an approved teacher leave also starts the search for substitutes.',
    ],
    features: [
      { title: 'Teacher leaves', description: 'Sick, casual or other, decided by the admin.' },
      { title: 'Student leaves', description: 'Decided by the class teacher.' },
      { title: 'Remarks', description: 'Say why a request was approved or rejected.' },
      { title: 'Leave report', description: 'Download the requests of your teachers.' },
    ],
    steps: [
      { title: 'Send a request', description: 'Dates and a reason, from any device.' },
      { title: 'Decide', description: 'The admin or class teacher is notified.' },
      { title: 'Get the answer', description: 'With a remark, as a notification.' },
      { title: 'Cover the class', description: 'Substitutes are found on the Premium plan.' },
    ],
    benefits: [
      { role: 'Office', description: 'It is clear who is away today.' },
      { role: 'Teachers', description: 'No paper application and no waiting outside the office.' },
      { role: 'Parents', description: 'Leave for a child without a written note.' },
    ],
    screenAlt: 'Leave requests of teachers in the admin portal with pending and approved counts',
    faqs: [
      {
        question: 'Can leave be asked for a day that has passed?',
        answer: 'Yes, for a limited time. A sick day can still be requested up to 30 days later.',
      },
      {
        question: 'Who approves a student’s leave?',
        answer: 'The class teacher. The admin can see student leaves too.',
      },
    ],
  },
  {
    slug: 'complaints',
    title: 'Complaint Management',
    tagline: 'No concern gets lost on the way.',
    availability: 'Advanced and Premium',
    summary:
      'Parents, students and teachers send a complaint from their portal. It has a number, a category and a status, and the whole conversation stays in one thread.',
    seo: {
      title: 'School Complaint Management System',
      description:
        'Parents, students and teachers send complaints online. Reply in one thread, follow the status and keep a record until it is resolved.',
    },
    image: '/images/services/complaints.webp',
    imageAlt: 'School administrator working on a laptop at her desk',
    chips: ['Replies in one thread', 'Status always visible'],
    overview: [
      'A concern told at the gate is easily forgotten. Here it is written down with a category such as academics, timetable, fees or facilities, and it stays open until the school has dealt with it.',
      'Both sides are notified of a reply. The sender can follow the status, or withdraw the complaint if it has been settled.',
    ],
    features: [
      {
        title: 'Categories',
        description: 'Academics, timetable, attendance, exams, fees and more.',
      },
      { title: 'Conversation', description: 'Questions and answers under the same complaint.' },
      { title: 'Status', description: 'Open, in progress, resolved or closed.' },
      { title: 'Search and filter', description: 'By sender, status, number or subject.' },
    ],
    steps: [
      { title: 'Send it', description: 'From the parent, student or teacher portal.' },
      { title: 'School replies', description: 'The admin is notified and answers in the thread.' },
      { title: 'Work on it', description: 'The status shows that it is in progress.' },
      { title: 'Resolve it', description: 'The record stays for later.' },
    ],
    benefits: [
      { role: 'Principals', description: 'Open concerns are on the dashboard.' },
      { role: 'Teachers', description: 'A proper way to report a problem.' },
      { role: 'Parents', description: 'They see that someone is working on it.' },
    ],
    screenAlt: 'Complaints page of the admin with number, sender, subject, category and status',
    faqs: [
      {
        question: 'Who can read a complaint?',
        answer: 'The sender and the school admin. Other parents and teachers cannot see it.',
      },
      {
        question: 'Can a complaint be withdrawn?',
        answer: 'Yes, by the person who sent it.',
      },
    ],
  },
  {
    slug: 'admissions',
    title: 'Admission Inquiries',
    tagline: 'Call back every parent who asked.',
    availability: 'Advanced and Premium',
    summary:
      'Write down each inquiry with the class, the phone number and the next date to call. The list shows who to call today and who is waiting too long.',
    seo: {
      title: 'School Admission Inquiry Management',
      description:
        'Keep every admission inquiry with calls, visits and the next date. See who to call today and turn an inquiry into a student. For schools in Pakistan.',
    },
    image: '/images/services/admissions.webp',
    imageAlt: 'List of admission inquiries with status and next call in SchoolCare360',
    chips: ['Calls due today', 'Inquiry to student'],
    overview: [
      'Many admissions are lost because nobody called back. Each inquiry here has a next date, and late calls are shown in red.',
      'Every call and visit is added as a note. When the parent decides, you admit the student from the inquiry and the two records stay linked.',
    ],
    features: [
      { title: 'Inquiry list', description: 'New, contacted, visited, admitted or not coming.' },
      { title: 'Follow-ups', description: 'What was discussed, and when to call again.' },
      { title: 'Due and late calls', description: 'Counted at the top and one click away.' },
      { title: 'Source', description: 'Walk-in, phone, referral, social media or website.' },
    ],
    steps: [
      { title: 'Save the inquiry', description: 'Child, parent, phone and class.' },
      { title: 'Call on the date', description: 'Calls due that day are at the top of the list.' },
      { title: 'Note the answer', description: 'Set the next date or close it.' },
      { title: 'Admit', description: 'The student form opens with the details filled in.' },
    ],
    benefits: [
      { role: 'Owners', description: 'They see how many inquiries become students.' },
      { role: 'Front office', description: 'No register of phone numbers to search.' },
      { role: 'Parents', description: 'The school remembers what was said last time.' },
    ],
    screenAlt:
      'Admission inquiry opened beside the list, with parent, phone, class and follow-up form',
    faqs: [
      {
        question: 'Can parents fill in an admission form online?',
        answer: 'Not at the moment. The school office enters the inquiry.',
      },
      {
        question: 'What happens when a child is admitted?',
        answer: 'A student record is created and the inquiry is marked as admitted.',
      },
    ],
  },
  {
    slug: 'families',
    title: 'Family Accounts',
    tagline: 'Brothers and sisters, one payment.',
    availability: 'Advanced and Premium',
    summary:
      'Join the children of one parent in a family account. The office sees what the family has to pay and records one payment for all of them.',
    seo: {
      title: 'Family Accounts for School Fees',
      description:
        'Join brothers and sisters in one family account, see one balance and record one payment for all children. School fee software for Pakistan.',
    },
    image: '/images/services/families.webp',
    imageAlt: 'List of family accounts with children and the amount to pay in SchoolCare360',
    chips: ['One balance per family', 'One login for parents'],
    overview: [
      'You do not have to look for brothers and sisters yourself. The system suggests families from students who share the same parent phone number.',
      'A payment is divided over the open bills of all children, the oldest first. In the portal the parent switches between the children without signing in again.',
    ],
    features: [
      { title: 'Suggested families', description: 'Found by the parent’s phone number.' },
      { title: 'One balance', description: 'What all the children have to pay together.' },
      { title: 'One payment', description: 'Oldest bills are paid first, across the children.' },
      { title: 'Switch child', description: 'For the parent in the family portal.' },
    ],
    steps: [
      { title: 'Accept a suggestion', description: 'Or make a family and add the children.' },
      { title: 'Open the family', description: 'See every open bill in one place.' },
      { title: 'Receive the payment', description: 'In full or in part.' },
      { title: 'Bills are updated', description: 'For each child, by the system.' },
    ],
    benefits: [
      { role: 'Office', description: 'One entry at the counter instead of three.' },
      { role: 'Owners', description: 'The total of a family is never a guess.' },
      { role: 'Parents', description: 'One visit, one amount and one login.' },
    ],
    screenAlt:
      'Family account with two children, their open bills and the form to receive a payment',
    faqs: [
      {
        question: 'Does a family get a discount by itself?',
        answer: 'No. You set a monthly discount on each student, and the voucher includes it.',
      },
      {
        question: 'Can a family pay a part of the amount?',
        answer: 'Yes. The oldest bills are settled first and the rest stays open.',
      },
    ],
  },
  {
    slug: 'substitutions',
    title: 'Teacher Substitutions',
    tagline: 'No class is left without a teacher.',
    availability: 'Premium',
    summary:
      'When a teacher is on leave, the system finds a free colleague for each period and tells them. You can change any choice.',
    seo: {
      title: 'Teacher Substitution Management',
      description:
        'Find a free teacher for every period of an absent teacher, same subject first. Automatic substitutions for schools in Pakistan.',
    },
    image: '/images/services/substitutions.webp',
    imageAlt: 'Dashboard of a teacher with check-in, the day’s timetable and open registers',
    chips: ['Free teachers, best first', 'Runs by itself each morning'],
    overview: [
      'A free teacher of the same subject comes first, then one who already teaches that class, then the one with the fewest substitutions and classes that day.',
      'It runs when a leave is approved and again every school morning at 6:30, so a change in the timetable is not missed. A teacher who did not come can be covered by hand.',
    ],
    features: [
      { title: 'Automatic choice', description: 'For every open period of a teacher on leave.' },
      { title: 'Change by hand', description: 'Pick another free teacher from the ranked list.' },
      { title: 'My Duties', description: 'The substitute sees the period and its class.' },
      {
        title: 'Register included',
        description: 'The substitute takes the attendance of that period.',
      },
    ],
    steps: [
      { title: 'Approve the leave', description: 'Or open an absent teacher of today.' },
      { title: 'Teachers are found', description: 'One for each period, where somebody is free.' },
      { title: 'They are notified', description: 'With class, subject and time.' },
      { title: 'Class goes on', description: 'And the register is not missed.' },
    ],
    benefits: [
      { role: 'Principals', description: 'The morning starts without a search for teachers.' },
      { role: 'Teachers', description: 'Extra periods are shared fairly.' },
      { role: 'Students', description: 'They have a lesson, not an empty period.' },
    ],
    screenAlt:
      'Substitutions of a day with the periods of two teachers on leave and their substitutes',
    faqs: [
      {
        question: 'Can I choose the substitute myself?',
        answer: 'Yes. The list shows who is free and how many periods they have that day.',
      },
      {
        question: 'What if nobody is free?',
        answer: 'The period is shown as open, so the office can deal with it.',
      },
    ],
  },
  {
    slug: 'exam-seating',
    title: 'Exam Seating and Duties',
    tagline: 'A seating plan for every paper, in one click.',
    availability: 'Premium',
    summary:
      'Add your rooms once. The system mixes the classes, gives every student a seat and puts teachers on duty in each room.',
    seo: {
      title: 'Exam Seating Plan Software',
      description:
        'Make exam seating plans that mix classes in each room, with teacher duties and a seat chart to print for the door. For schools in Pakistan.',
    },
    image: '/images/services/exam-seating.webp',
    imageAlt: 'Seating plan with rooms, seats and teachers on duty in SchoolCare360',
    chips: ['Classes mixed in every room', 'Chart ready for the door'],
    overview: [
      'You choose the rooms and how many teachers each one needs. Students of the same class are kept apart as long as there is room, for every paper of the exam.',
      'Each room gets a chart with names, classes and roll numbers to print and hang on the door. Room and seat also appear on the admit card.',
    ],
    features: [
      { title: 'Your rooms', description: 'Rows and seats of each hall, saved once.' },
      {
        title: 'Mixed seating',
        description: 'Two students of one class do not sit together if there is room.',
      },
      { title: 'Teacher duties', description: 'Given by the system and changed by you.' },
      { title: 'Seat chart', description: 'One page for each room, to print or save as PDF.' },
    ],
    steps: [
      { title: 'Add rooms', description: 'With rows and seats.' },
      { title: 'Publish the exam', description: 'The papers and times are already there.' },
      { title: 'Make the plan', description: 'Seats and duties for all papers together.' },
      { title: 'Print', description: 'Charts for the doors and admit cards for students.' },
    ],
    benefits: [
      { role: 'Exam office', description: 'Hours of work on paper become a few minutes.' },
      { role: 'Teachers', description: 'Their room and time are under My Duties.' },
      { role: 'Students', description: 'They know their seat before they arrive.' },
    ],
    screenAlt: 'Seat chart of an exam room with the name, class and roll number of every seat',
    faqs: [
      {
        question: 'Do students see their seat?',
        answer: 'Yes. Room and seat are printed on the admit card.',
      },
      {
        question: 'Can I change the plan later?',
        answer: 'Yes. Make it again with other rooms, or change the teachers of one room.',
      },
    ],
  },
  {
    slug: 'certificates',
    title: 'Certificates and Cards',
    tagline: 'Filled in, numbered and ready to print.',
    availability: 'Premium',
    summary:
      'Issue leaving and character certificates, and print admit cards and result cards for a whole class. Names, marks and dates come from the record.',
    seo: {
      title: 'School Certificates, Admit Cards and Result Cards',
      description:
        'Issue numbered leaving and character certificates and print admit cards and result cards with your school’s name and logo. For schools in Pakistan.',
    },
    image: '/images/services/certificates.webp',
    imageAlt: 'Character certificate of a student, ready to print from SchoolCare360',
    chips: ['Your school’s name and logo', 'A whole class together'],
    overview: [
      'Each certificate has its own number and is kept, so you can find and print it again years later. Unpaid dues are shown before a leaving certificate is issued.',
      'Result cards carry the approved marks, the grade and the class position. Admit cards carry the date sheet, the room and the seat.',
    ],
    features: [
      { title: 'Leaving certificate', description: 'With a check of the student’s unpaid dues.' },
      { title: 'Character certificate', description: 'Conduct and remarks are yours to write.' },
      { title: 'Result cards', description: 'For one student or the whole class.' },
      { title: 'Admit cards', description: 'With date sheet, room and seat.' },
    ],
    steps: [
      { title: 'Choose', description: 'The student, or the exam and class.' },
      { title: 'Check', description: 'The details are already filled in.' },
      { title: 'Issue', description: 'A certificate gets its number.' },
      { title: 'Print', description: 'On paper or as a PDF.' },
    ],
    benefits: [
      { role: 'Office', description: 'Nothing is typed a second time.' },
      { role: 'Principals', description: 'Every certificate can be traced by its number.' },
      { role: 'Parents', description: 'They get a clean document without a long wait.' },
    ],
    screenAlt: 'Result card with the marks and grade of each subject, ready to print for a class',
    faqs: [
      {
        question: 'Can a certificate be cancelled?',
        answer: 'Yes. It stays in the list and is marked as cancelled.',
      },
      {
        question: 'Does it show our logo?',
        answer: 'Yes, once you have added it in the school settings.',
      },
    ],
  },
  {
    slug: 'board-registration',
    title: 'Board Registration',
    tagline: 'Complete details before the last date.',
    availability: 'Premium',
    summary:
      'Collect what the board asks for classes 9 to 12. You see what is missing for each student and download one Excel file when it is complete.',
    seo: {
      title: 'Board Registration Data for Classes 9 to 12',
      description:
        'Collect B-Form, CNIC, photos and groups of classes 9 to 12, see what is missing and download one Excel file for board registration in Pakistan.',
    },
    image: '/images/services/board-registration.webp',
    imageAlt: 'Class list with complete and missing board details in SchoolCare360',
    chips: ['Missing details listed', 'One Excel file'],
    overview: [
      'Board forms are often delayed by one missing number. The class list shows at once whose B-Form number, father’s CNIC, mother’s name, group or photo is still missing.',
      'Details you already have are taken from the student record. When the class is ready, download the file and use it to fill in the form of your board.',
    ],
    features: [
      { title: 'Missing details', description: 'Named for each student of the class.' },
      { title: 'Student photo', description: 'Added once and kept with the details.' },
      { title: 'Groups', description: 'Science, computer science, arts, commerce and more.' },
      { title: 'Excel file', description: 'The whole class in one download.' },
    ],
    steps: [
      { title: 'Open the class', description: 'Classes 9 to 12.' },
      { title: 'See what is missing', description: 'The list names it for each student.' },
      { title: 'Fill it in', description: 'Form, photo and group.' },
      { title: 'Download', description: 'One Excel file for the class.' },
    ],
    benefits: [
      { role: 'Office', description: 'No messages back and forth about one number.' },
      { role: 'Principals', description: 'They know how far each class is.' },
      { role: 'Parents', description: 'They are asked once, for what is really missing.' },
    ],
    screenAlt:
      'Board registration of class 9 with complete students, missing details and the student form',
    faqs: [
      {
        question: 'Does it send the data to the board?',
        answer:
          'No. It prepares the file. The school submits the registration to the board itself.',
      },
      {
        question: 'Do the columns match every board?',
        answer: 'Each board has its own form, so match the columns with those of your board.',
      },
    ],
  },
  {
    slug: 'analytics',
    title: 'Dashboard and Analytics',
    tagline: 'The state of your school on one page.',
    availability: 'Dashboard in all plans · analytics in Advanced and Premium',
    summary:
      'The dashboard shows students, teachers, complaints and fees of the day. Analytics goes further with six months of collection, by class and by student.',
    seo: {
      title: 'School Dashboard and Fee Analytics',
      description:
        'A dashboard for school owners and principals in Pakistan: students, teachers, complaints and fee collection by month, by class and by student.',
    },
    image: '/images/services/analytics.webp',
    imageAlt: 'Admin dashboard with totals of students, teachers, announcements and complaints',
    chips: ['Six-month fee trend', 'Collection by class'],
    overview: [
      'The figures come from the work your staff already does: registers, vouchers, payments and complaints. Nobody prepares a report for them.',
      'You see which class is behind with its fees and which students have the largest pending amount, and can go from there to the voucher.',
    ],
    features: [
      { title: 'Dashboard', description: 'Students, staff, complaints and fees of today.' },
      { title: 'Collection trend', description: 'Collected amounts of the last six months.' },
      { title: 'By class', description: 'The collection rate of each class.' },
      { title: 'Largest pending fees', description: 'With a link to record the payment.' },
    ],
    steps: [
      { title: 'Staff works as usual', description: 'Registers, vouchers and payments.' },
      { title: 'Figures add up', description: 'Without a separate entry.' },
      { title: 'Open the month', description: 'This one or an earlier one.' },
      { title: 'Download', description: 'The report of the month.' },
    ],
    benefits: [
      { role: 'Owners', description: 'The position of the school from anywhere.' },
      { role: 'Principals', description: 'Facts for the staff meeting.' },
      { role: 'Office', description: 'No figures to prepare on request.' },
    ],
    screenAlt:
      'Fee analytics with collection trend, status, collection by class and largest pending fees',
    faqs: [
      {
        question: 'How current are the figures?',
        answer: 'They are read from your records each time you open the page.',
      },
      {
        question: 'Who can see them?',
        answer: 'Only the school admin. Teachers and parents have no access to school-wide fees.',
      },
    ],
  },
];
