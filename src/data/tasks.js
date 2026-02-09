export const tasks = [
  { id:1, title:'Attend ICT Lecture – Web Technologies', date:'2026-02-03', group:'Lectures', color:'#FB7185', assigneeInitials:'IN', time:'2d ago', status:'In Progress', category: 'tasks' },
  { id:2, title:'Submit Tutorial 01', date:'2026-02-05', group:'Assignments', color:'#60A5FA', assigneeInitials:'IN', time:'1d ago', status:'Pending', category: 'tasks' },
  { id:3, title:'Group Discussion – Database Design', date:'2026-02-07', group:'Group Work', color:'#34D399', assigneeInitials:'IN', time:'3h ago', status:'Done', category: 'tasks' },
  { id:4, title:'Attend Practical Session – JavaScript', date:'2026-02-10', group:'Practical Sessions', color:'#F59E0B', assigneeInitials:'IN', time:'4d ago', status:'In Progress', category: 'tasks' },
  { id:5, title:'Prepare for Mid-Semester Examination', date:'2026-02-14', group:'Exams', color:'#A78BFA', assigneeInitials:'IN', time:'6h ago', status:'Pending', category: 'goals' },
  { id:6, title:'Attend Presentation – Sensor Network Applications', date:'2026-02-18', group:'Presentations', color:'#EC4899', assigneeInitials:'IN', time:'1h ago', status:'Pending', category: 'monthly' }
]

export const groups = [
  { id: 'g1', title:'My Academic Tasks', desc:'Current assignments and coursework', progress: 72, users: ['IN']},
  { id: 'g2', title:'Academic Goals', desc:'Long-term academic objectives', progress: 60, users: ['IN']},
  { id: 'g3', title:'Monthly Study Plan', desc:'Study schedule and milestones', progress: 50, users: ['IN']}
]
