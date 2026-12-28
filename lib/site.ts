export const SITE = {
  name: "Jordi",
  fullName: "Jordi van den Heuvel",
  whatsapp: "31612425390",
  whatsappDisplay: "06 12 42 53 90",
  linkedin: "https://www.linkedin.com/in/jordi-van-den-heuvel-958680257",
  defaultMessage: "Hoi Jordi, ik wil graag een website of software laten maken.",
} as const;

export function whatsappHref(message?: string) {
  const text = encodeURIComponent(message || SITE.defaultMessage);
  return `https://wa.me/${SITE.whatsapp}?text=${text}`;
}
