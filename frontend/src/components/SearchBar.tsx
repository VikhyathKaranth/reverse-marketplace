
interface SearchBarProps {
  searchTerm: string;
  onSearch: (value: string) => void;
}

function SearchBar({ searchTerm, onSearch }: SearchBarProps) {
  return (
    <input
      type="text"
      placeholder="Search items, skills or services..."
      value={searchTerm}
      onChange={(e) => onSearch(e.target.value)}
    />
  );
}

export default SearchBar;
