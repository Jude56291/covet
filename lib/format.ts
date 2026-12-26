const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 });
const compact = new Intl.NumberFormat("en-US");

/** $1,149.00 */
export const money = (n: number) => usd.format(n);

/** 1,204 */
export const count = (n: number) => compact.format(n);

/** "james@gmail.com" → "j****@g**il.com" (shown in dashboard chrome, as in the mockups). */
export function maskEmail(email: string | null | undefined): string {
  if (!email) return "";
  const [local, domain = ""] = email.split("@");
  return `${local.slice(0, 1)}****@${domain.slice(0, 1)}**${domain.slice(3)}`;
}
