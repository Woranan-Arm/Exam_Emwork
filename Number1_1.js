function getUrgentPatient(queue, currentTime) {
  if (!queue || queue.length === 0) return null;

  let urgentPatient = null;

  for (const patient of queue) {
    const waitTime = currentTime - patient.arrivalTime;

    const effectiveType =
      patient.type === "E" || (patient.type === "N" && waitTime > 60)
        ? "E"
        : "N";

    const patientPriority = effectiveType === "E" ? 1 : 0;

    if (urgentPatient === null) {
      urgentPatient = { ...patient, effectiveType, patientPriority };
      continue;
    }

    if (patientPriority > urgentPatient.patientPriority) {
      urgentPatient = { ...patient, effectiveType, patientPriority };
    }
    else if (
      patientPriority === urgentPatient.patientPriority &&
      patient.severity > urgentPatient.severity
    ) {
      urgentPatient = { ...patient, effectiveType, patientPriority };
    }
  }

  return urgentPatient;
}




const queue = [
  { id: 1, type: "E", severity: 6, arrivalTime: 100 },
  { id: 2, type: "E", severity: 9, arrivalTime: 110 }
];

console.log(getUrgentPatient(queue, 120));