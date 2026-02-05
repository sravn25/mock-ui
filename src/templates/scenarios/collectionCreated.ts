export function collectionCreatedTemplate() {
  return {
    timestamp: Math.floor(Date.now() / 1000),
    code: `COL-${crypto.randomUUID().slice(0, 6)}`,
    customer_id: "CUS-01",
    department_id: "DEP-01",
    collection_class: "regular",
    return_kind: "clean",
    servicing: true,
    lines: [
      {
        linen_type_id: "LT-01",
        count: 30,
      },
    ],
  };
}
