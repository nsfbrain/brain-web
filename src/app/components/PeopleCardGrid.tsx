import PersonCard from './cards/PersonCard';
import { type Person, INSTITUTION_NAMES } from '@/data/people';
import { personListKey, personProfileHref } from '@/lib/slug';

type Props = {
  people: Person[];
  /** 3/4 for faculty and leadership, 4/5 for students and staff (design guide B6.9). */
  ratio: '3/4' | '4/5';
  /** When set, a person with a matching profile links to it. Otherwise cards use person.href. */
  profileSlugs?: Set<string>;
  /** h3 when the grid sits under a section h2 (leadership). */
  titleAs?: 'h2' | 'h3';
  /** Preload the first row of photos. Turn off for a grid that starts below the fold. */
  preloadFirstRow?: boolean;
};

/** Cards in the widest first row (xl shows 5 across). Their photos are preloaded for LCP. */
const FIRST_ROW = 5;

/** The people card grid shared by PeopleGrid (filterable lists) and the leadership page. */
export default function PeopleCardGrid({ people, ratio, profileSlugs, titleAs, preloadFirstRow = true }: Props) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-5 gap-y-8">
      {people.map((person, index) => (
        <PersonCard
          key={personListKey(person)}
          name={person.name}
          role={person.tags[0]}
          university={person.affiliation[0] ? INSTITUTION_NAMES[person.affiliation[0]] : undefined}
          src={person.src}
          href={personProfileHref(person, profileSlugs)}
          ratio={ratio}
          titleAs={titleAs}
          preload={preloadFirstRow && index < FIRST_ROW}
        />
      ))}
    </div>
  );
}
