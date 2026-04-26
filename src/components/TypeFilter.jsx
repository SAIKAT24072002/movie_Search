import { Filter } from 'lucide-react';

const TypeFilter = ({ currentType, onTypeChange }) => {
  return (
    <div className="flex items-center gap-3">
      <Filter className="w-5 h-5 text-gray-400" />
      <select
        value={currentType}
        onChange={(e) => onTypeChange(e.target.value)}
        className="input-field py-2 pl-3 pr-10 appearance-none cursor-pointer bg-surface border-gray-700 hover:border-gray-500 focus:ring-1 focus:ring-primary w-40"
      >
        <option value="">All Types</option>
        <option value="movie">Movies</option>
        <option value="series">Series</option>
        <option value="episode">Episodes</option>
      </select>
    </div>
  );
};

export default TypeFilter;
