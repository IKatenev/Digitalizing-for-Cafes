export function normalisePhone(value, locale = "en") {
  if (typeof value !== "string" || !/^[+\d\s().-]{1,30}$/.test(value)) {
    return "";
  }
  const compact = value.replace(/[\s().-]/g, "");
  if (locale === "ru") {
    return /^(?:\+7|7|8)[3489]\d{9}$/.test(compact) ? `+7${compact.slice(-10)}` : "";
  }
  const national = compact.replace(/^(?:\+44|0044)0?/, "0");
  return /^0[12378]\d{8,9}$/.test(national) ? `+44${national.slice(1)}` : "";
}

export function validateEnquiry(data) {
  if (!data || typeof data !== "object") {
    return null;
  }
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const phone = normalisePhone(data.phone, data.locale);
  if (
    !name ||
    name.length > 100 ||
    [...name].some((character) => character.charCodeAt(0) < 32) ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !phone ||
    data.agreement !== true
  ) {
    return null;
  }
  return { name, email, phone };
}
