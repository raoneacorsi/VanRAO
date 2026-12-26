// Legacy service records do not always contain the previous schedule or installation.
// A financial cancellation must not invent that missing operational history.
export function expenseHasOperationalLink(data, expense) {
  return !!(expense.maintenancePlan || expense.componentNames || expense.maintenanceSchedule || expense.documentId ||
    data.maintenance?.some(r => r.history?.some(h => h.expenseId === expense.id)) ||
    data.vehicles?.some(v => v.tires?.some(t => t.expenseIds?.includes(expense.id))));
}
export function checkExpenseCorrection(data, old, next, approved) {
  if (!old || !expenseHasOperationalLink(data, old)) return;
  const changed = ['date','odometer','vehicleId','category','maintenancePlan','componentNames','documentId'].some(k => String(old[k] ?? '') !== String(next[k] ?? ''));
  if (changed) throw Error('Corrija os dados operacionais separadamente antes de alterar o vínculo da despesa.');
  if (!!old.cancelled !== !!next.cancelled && !approved) throw Error('Confirme a exclusão ou restauração financeira, preservando o histórico operacional.');
}
