import FlightSearchCard from '../search/FlightSearchCard';
import CabSearchCard from '../search/CabSearchCard';
import HotelSearchCard from '../search/HotelSearchCard';
import VillasSearchCard from '../search/VillasSearchCard';
import TrainSearchCard from '../search/TrainSearchCard';
import BusSearchCard from '../search/BusSearchCard';
import SearchCard from '../search/SearchCard';
import { getModuleConfig } from '../../utils/moduleConfigs';
import CategoryTabs from './CategoryTabs';

function SearchShell({ moduleSlug, config }) {
  if (moduleSlug === 'flights') return <FlightSearchCard config={config} />;
  if (moduleSlug === 'cabs') return <CabSearchCard config={config} />;
  if (moduleSlug === 'hotels') return <HotelSearchCard config={config} />;
  if (moduleSlug === 'homestays') return <VillasSearchCard config={config} />;
  if (moduleSlug === 'trains') return <TrainSearchCard config={config} />;
  if (moduleSlug === 'buses') return <BusSearchCard config={config} />;
  return <SearchCard config={config} />;
}

export default function SubNavbar({ moduleSlug }) {
  const config = getModuleConfig(moduleSlug);

  return (
    <section
      className="hero-overlay pb-10 pt-8 md:pb-16"
      style={{
        '--hero-image': config.heroImage,
        minHeight: '320px',
      }}
    >
      <div className="page-shell flex flex-col items-center">
        <div className="relative mt-12 flex w-full max-w-6xl flex-col items-center">
          <div className="absolute -top-[34px] z-20 w-full max-w-5xl">
            <CategoryTabs />
          </div>

          <div className="z-10 flex w-full flex-col rounded-[20px] bg-white pt-10 shadow-lg">
            <div className="relative p-4 md:p-8">
              <SearchShell moduleSlug={moduleSlug} config={config} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
