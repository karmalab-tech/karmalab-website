import { KLHeading } from '../KLHeading';
import { sectionWrapClass } from './shared';

const clientTypes = [
  {
    label: 'Production Companies',
    desc: 'Integrating new technologies without lowering production standards.',
    image: '/assets/production_companies.png',
  },
  {
    label: 'Cultural Institutions',
    desc: 'Building immersive experiences with meaning, not just effects.',
    image: '/assets/cultural_institutions.png',
  },
  {
    label: 'Brands',
    desc: 'Creating ambitious projects that remain human, intentional, and well crafted.',
    image: '/assets/brands.png',
  },
  {
    label: 'Artists and Creators',
    desc: 'Looking for structure, clarity, and ways to execute their vision.',
    image: '/assets/artists.png',
  },
];

const clients = [
  'ARTE',
  'France Télévisions',
  'Cinétévé',
  'Primordial Soup',
  'Atlas V',
  'Ville de Paris',
  'Journées du Patrimoine',
  'ADAGP',
  'Inrō',
  'LVMH',
  'Nona Source',
  'Kenzo',
  "L'Oréal",
];

export const SectionForWho = () => (
  <section id="clients" className={sectionWrapClass}>
    <KLHeading className="mb-10 md:mb-16">For whom</KLHeading>

    <div className="grid grid-cols-2 gap-3 max-md:grid-cols-1">
      {clientTypes.map((ct) => (
        <div
          key={ct.label}
          className="flex items-center gap-6 rounded-[32px] p-6 pr-8 max-sm:items-start max-sm:gap-4 max-sm:p-5"
          style={{
            background:
              'radial-gradient(140% 120% at 0% 50%, rgba(255,255,255,.06), rgba(255,255,255,.012) 55%)',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,.07)',
          }}
        >
          <img
            src={ct.image}
            alt=""
            className="block h-[104px] w-[104px] shrink-0 object-cover mix-blend-lighten max-sm:h-[76px] max-sm:w-[76px]"
            style={{
              WebkitMaskImage: 'radial-gradient(closest-side, #000 72%, transparent)',
              maskImage: 'radial-gradient(closest-side, #000 72%, transparent)',
            }}
          />
          <div>
            <KLHeading as="h3" size="card">
              {ct.label}
            </KLHeading>
            <p className="mt-2.5 mb-0 max-w-[440px] text-[17px] leading-[1.5] text-kl-fog">
              {ct.desc}
            </p>
          </div>
        </div>
      ))}
    </div>

    <div className="mt-24">
      <KLHeading as="h3" size="card" className="mb-7">
        Our clients
      </KLHeading>
      <ul className="m-0 flex list-none flex-wrap gap-x-[clamp(20px,2.6vw,40px)] gap-y-2 p-0">
        {clients.map((c) => (
          <li
            key={c}
            className="text-[clamp(24px,2.6vw,38px)] leading-[1.25] font-[600] tracking-[-0.02em] text-kl-steel transition-colors duration-300 [font-stretch:80%] hover:text-kl-bone"
          >
            {c}
          </li>
        ))}
      </ul>
    </div>
  </section>
);
