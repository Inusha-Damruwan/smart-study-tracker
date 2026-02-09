export function filterTasksByView(tasks, viewKey){
  if(!viewKey || viewKey === 'all') return tasks
  const today = new Date().toISOString().slice(0,10)
  if(viewKey === 'today'){
    return tasks.filter(t => t.date === today)
  }
  if(viewKey === 'overdue'){
    return tasks.filter(t => {
      if(!t.date) return false
      return t.date < today && (t.status || '').toLowerCase() !== 'done'
    })
  }
  return tasks
}
