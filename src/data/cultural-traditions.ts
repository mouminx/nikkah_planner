import { CulturalGroup, EventType } from "@prisma/client";

interface CulturalEventTemplate {
  type: EventType;
  name: string;
  description: string;
  typicalDayOffset: number; // Days before the main wedding day (0 = wedding day)
}

interface CulturalTemplate {
  group: CulturalGroup;
  label: string;
  typicalEvents: CulturalEventTemplate[];
}

export const culturalTemplates: CulturalTemplate[] = [
  {
    group: "KASHMIRI",
    label: "Kashmiri",
    typicalEvents: [
      { type: "ENGAGEMENT", name: "Nishaan", description: "Formal engagement ceremony where families exchange gifts and sweets", typicalDayOffset: -90 },
      { type: "MEHNDI", name: "Mehndi Raat", description: "Mehndi application ceremony with traditional Kashmiri music", typicalDayOffset: -2 },
      { type: "NIKKAH", name: "Nikkah", description: "Islamic marriage contract ceremony", typicalDayOffset: 0 },
      { type: "SHAADI", name: "Wazwaan", description: "Grand multi-course Kashmiri feast and celebration", typicalDayOffset: 0 },
      { type: "WALIMA", name: "Walima", description: "Reception hosted by the groom's family", typicalDayOffset: 1 },
    ],
  },
  {
    group: "PAKISTANI_PUNJABI",
    label: "Pakistani Punjabi",
    typicalEvents: [
      { type: "DHOLKI", name: "Dholki", description: "Traditional ladies' music night with dholak drums", typicalDayOffset: -7 },
      { type: "MAYUN", name: "Mayun", description: "Haldi/ubtan ceremony where turmeric paste is applied", typicalDayOffset: -2 },
      { type: "MEHNDI", name: "Mehndi", description: "Henna night with music, dancing, and colorful decor", typicalDayOffset: -1 },
      { type: "NIKKAH", name: "Nikkah", description: "Islamic marriage contract ceremony", typicalDayOffset: 0 },
      { type: "SHAADI", name: "Baraat", description: "Groom's procession and main wedding ceremony", typicalDayOffset: 0 },
      { type: "WALIMA", name: "Walima", description: "Post-wedding reception hosted by the groom's family", typicalDayOffset: 1 },
    ],
  },
  {
    group: "PAKISTANI_SINDHI",
    label: "Pakistani Sindhi",
    typicalEvents: [
      { type: "ENGAGEMENT", name: "Mangni", description: "Formal engagement with ring exchange and sweets", typicalDayOffset: -60 },
      { type: "MEHNDI", name: "Mehndi", description: "Mehndi celebration with Sindhi folk music", typicalDayOffset: -1 },
      { type: "NIKKAH", name: "Nikkah", description: "Islamic marriage contract ceremony", typicalDayOffset: 0 },
      { type: "SHAADI", name: "Shaadi", description: "Main wedding ceremony and celebration", typicalDayOffset: 0 },
      { type: "WALIMA", name: "Walima", description: "Reception hosted by the groom's family", typicalDayOffset: 1 },
    ],
  },
  {
    group: "PAKISTANI_PASHTUN",
    label: "Pakistani Pashtun",
    typicalEvents: [
      { type: "ENGAGEMENT", name: "Wadah", description: "Formal engagement ceremony", typicalDayOffset: -30 },
      { type: "MEHNDI", name: "Mehndi", description: "Mehndi ceremony with Pashto music and attan dance", typicalDayOffset: -1 },
      { type: "NIKKAH", name: "Nikkah", description: "Islamic marriage contract ceremony", typicalDayOffset: 0 },
      { type: "SHAADI", name: "Wada", description: "Main wedding ceremony", typicalDayOffset: 0 },
      { type: "WALIMA", name: "Walima", description: "Reception hosted by the groom's family", typicalDayOffset: 1 },
    ],
  },
  {
    group: "INDIAN_NORTH",
    label: "North Indian Muslim",
    typicalEvents: [
      { type: "ENGAGEMENT", name: "Mangni", description: "Ring exchange and engagement ceremony", typicalDayOffset: -60 },
      { type: "HALDI", name: "Haldi", description: "Turmeric ceremony for bride and groom", typicalDayOffset: -2 },
      { type: "MEHNDI", name: "Mehndi", description: "Elaborate mehndi ceremony with sangeet", typicalDayOffset: -1 },
      { type: "NIKKAH", name: "Nikkah", description: "Islamic marriage contract ceremony", typicalDayOffset: 0 },
      { type: "SHAADI", name: "Baraat & Rukhsati", description: "Groom's procession, wedding ceremony, and bride's farewell", typicalDayOffset: 0 },
      { type: "WALIMA", name: "Walima", description: "Grand reception hosted by the groom's family", typicalDayOffset: 1 },
    ],
  },
  {
    group: "INDIAN_SOUTH",
    label: "South Indian Muslim",
    typicalEvents: [
      { type: "ENGAGEMENT", name: "Nishchayam", description: "Formal engagement ceremony", typicalDayOffset: -30 },
      { type: "MEHNDI", name: "Mehndi", description: "Henna application ceremony", typicalDayOffset: -1 },
      { type: "NIKKAH", name: "Nikkah", description: "Islamic marriage contract ceremony", typicalDayOffset: 0 },
      { type: "SHAADI", name: "Wedding Reception", description: "Main wedding celebration", typicalDayOffset: 0 },
      { type: "WALIMA", name: "Walima", description: "Post-wedding feast", typicalDayOffset: 1 },
    ],
  },
  {
    group: "INDIAN_HYDERABADI",
    label: "Hyderabadi",
    typicalEvents: [
      { type: "ENGAGEMENT", name: "Mangni", description: "Engagement ceremony with exchange of gifts", typicalDayOffset: -60 },
      { type: "MEHNDI", name: "Mehndi Ki Raat", description: "Grand mehndi celebration with Hyderabadi music", typicalDayOffset: -1 },
      { type: "NIKKAH", name: "Nikkah", description: "Islamic marriage contract with traditional Hyderabadi customs", typicalDayOffset: 0 },
      { type: "SHAADI", name: "Jilwa", description: "Bride and groom see each other's face in a mirror", typicalDayOffset: 0 },
      { type: "WALIMA", name: "Walima", description: "Grand Hyderabadi feast and reception", typicalDayOffset: 1 },
    ],
  },
  {
    group: "BANGLADESHI",
    label: "Bangladeshi",
    typicalEvents: [
      { type: "ENGAGEMENT", name: "Paka Dekha", description: "Formal engagement where marriage is finalized", typicalDayOffset: -30 },
      { type: "HALDI", name: "Gaye Holud", description: "Turmeric ceremony with music and dancing", typicalDayOffset: -1 },
      { type: "NIKKAH", name: "Nikkah", description: "Islamic marriage contract ceremony", typicalDayOffset: 0 },
      { type: "SHAADI", name: "Bou Bhaat", description: "Bride's first rice-serving ceremony at groom's home", typicalDayOffset: 1 },
      { type: "WALIMA", name: "Walima", description: "Reception celebration", typicalDayOffset: 2 },
    ],
  },
  {
    group: "ARAB",
    label: "Arab",
    typicalEvents: [
      { type: "ENGAGEMENT", name: "Khutbah / Fatiha", description: "Recitation of Al-Fatiha to formalize the engagement", typicalDayOffset: -30 },
      { type: "NIKKAH", name: "Katb Al-Kitab", description: "Signing of the Islamic marriage contract", typicalDayOffset: 0 },
      { type: "SHAADI", name: "Zaffa", description: "Wedding procession with music and celebration", typicalDayOffset: 0 },
      { type: "WALIMA", name: "Walima", description: "Wedding feast and celebration", typicalDayOffset: 1 },
    ],
  },
  {
    group: "SOMALI",
    label: "Somali",
    typicalEvents: [
      { type: "ENGAGEMENT", name: "Suuryo", description: "Exchange of gifts between families", typicalDayOffset: -14 },
      { type: "MEHNDI", name: "Henna Night", description: "Bride's henna application with Somali music", typicalDayOffset: -1 },
      { type: "NIKKAH", name: "Nikkah", description: "Islamic marriage contract ceremony", typicalDayOffset: 0 },
      { type: "SHAADI", name: "Aroos", description: "Main wedding celebration with traditional Somali customs", typicalDayOffset: 0 },
      { type: "WALIMA", name: "Walima", description: "Wedding reception and feast", typicalDayOffset: 1 },
    ],
  },
  {
    group: "CONVERT_WESTERN",
    label: "Convert / Western Muslim",
    typicalEvents: [
      { type: "NIKKAH", name: "Nikkah Ceremony", description: "Islamic marriage contract, often combined with a Western-style ceremony", typicalDayOffset: 0 },
      { type: "SHAADI", name: "Wedding Reception", description: "Celebration with family and friends", typicalDayOffset: 0 },
      { type: "WALIMA", name: "Walima", description: "Post-wedding celebration, can be the next day or same day", typicalDayOffset: 1 },
    ],
  },
  {
    group: "AFGHAN",
    label: "Afghan",
    typicalEvents: [
      { type: "ENGAGEMENT", name: "Shirini Khori", description: "Sweet-eating ceremony to formalize engagement", typicalDayOffset: -30 },
      { type: "MEHNDI", name: "Shab-e-Henna", description: "Henna night celebration", typicalDayOffset: -1 },
      { type: "NIKKAH", name: "Nikkah", description: "Islamic marriage contract ceremony", typicalDayOffset: 0 },
      { type: "SHAADI", name: "Wedding Ceremony", description: "Main wedding celebration with attan dance", typicalDayOffset: 0 },
      { type: "WALIMA", name: "Walima", description: "Post-wedding feast", typicalDayOffset: 1 },
    ],
  },
  {
    group: "TURKISH",
    label: "Turkish",
    typicalEvents: [
      { type: "ENGAGEMENT", name: "Nisan", description: "Engagement party with ring exchange", typicalDayOffset: -60 },
      { type: "MEHNDI", name: "Kina Gecesi", description: "Henna night with Turkish folk traditions", typicalDayOffset: -1 },
      { type: "NIKKAH", name: "Imam Nikahi", description: "Religious marriage ceremony", typicalDayOffset: 0 },
      { type: "SHAADI", name: "Dugun", description: "Main wedding celebration", typicalDayOffset: 0 },
    ],
  },
  {
    group: "MALAYSIAN_INDONESIAN",
    label: "Malaysian / Indonesian",
    typicalEvents: [
      { type: "ENGAGEMENT", name: "Merisik & Meminang", description: "Investigation and formal proposal ceremony", typicalDayOffset: -60 },
      { type: "NIKKAH", name: "Akad Nikah", description: "Islamic marriage contract ceremony", typicalDayOffset: 0 },
      { type: "SHAADI", name: "Bersanding", description: "Sitting-in-state ceremony where couple is enthroned", typicalDayOffset: 0 },
      { type: "WALIMA", name: "Kenduri", description: "Wedding feast for community", typicalDayOffset: 1 },
    ],
  },
];

export function getTemplateForCulture(group: CulturalGroup): CulturalTemplate | undefined {
  return culturalTemplates.find((t) => t.group === group);
}
