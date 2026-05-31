export interface IBarber {
  _id: string;
  name: string;
  slug: string;
  title: string;
  bio: string;
  photoUrl: string;
  specialties: string[];
  yearsExperience: number;
  featured: boolean;
}

/** Static seed barbers shown on the home page until a real DB is wired up. */
export const SEED_BARBERS: IBarber[] = [
  {
    _id: "1",
    name: "Marcus Reed",
    slug: "marcus-reed",
    title: "Master Barber",
    bio: "15 years behind the chair. Marcus specialises in classic taper fades and old-school straight-razor shaves that keep clients coming back every week.",
    photoUrl: "",
    specialties: ["Taper Fade", "Straight Razor", "Beard Sculpt"],
    yearsExperience: 15,
    featured: true,
  },
  {
    _id: "2",
    name: "Diego Varela",
    slug: "diego-varela",
    title: "Senior Barber",
    bio: "Diego blends barbering tradition with modern texture techniques. Known for his signature skin fades and creative line-up work.",
    photoUrl: "",
    specialties: ["Skin Fade", "Line-Up", "Textured Cuts"],
    yearsExperience: 9,
    featured: true,
  },
  {
    _id: "3",
    name: "Elijah Osei",
    slug: "elijah-osei",
    title: "Barber & Grooming Specialist",
    bio: "Elijah brings precision and artistry to every cut. His expertise in afro-textured hair and bespoke beard grooming is unmatched in the city.",
    photoUrl: "",
    specialties: ["Afro Texture", "Beard Grooming", "Hot Towel Shave"],
    yearsExperience: 7,
    featured: true,
  },
];
