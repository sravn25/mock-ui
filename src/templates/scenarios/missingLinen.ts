export function missingLinenTemplate() {
  return {
    scenario: "missing_linen",
    now: new Date().toISOString(),
    client_id: "client-a",
    events: [
      {
        linen_id: "LIN-001",
        department_id: "DEP-01",
        missing_since_days: 90,
      },
    ],
  };
}
