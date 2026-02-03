const buildCurl = (
  method: "GET" | "POST",
  url: string,
  headers?: Record<string, string>,
  body?: string,
) => {
  const h = headers
    ? Object.entries(headers)
        .map(([k, v]) => `-H "${k}: ${v}"`)
        .join(" ")
    : "";

  const d = body ? `-d '${body.replace(/'/g, `'\\''`)}'` : "";

  return `curl -X ${method} ${h} ${d} "${url}"`;
};

const isValidJson = (payload: string): boolean => {
  try {
    JSON.parse(payload);
    return true;
  } catch {
    return false;
  }
};

export { buildCurl, isValidJson };
