import { forwardRef } from 'react';
import { Search } from 'lucide-react';

export interface SearchInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  onSearch?: (value: string) => void;
}

const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  ({ className = '', onSearch, onChange, ...props }, ref) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange?.(e);
      onSearch?.(e.target.value);
    };

    return (
      <div className="relative">
        <Search
          className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-text-secondary"
          aria-hidden="true"
        />
        <input
          ref={ref}
          type="search"
          className={`w-full rounded-lg border border-brand-border bg-white py-2 pl-10 pr-3 text-sm text-brand-text placeholder:text-brand-text-secondary focus-ring ${className}`}
          {...props}
          onChange={handleChange}
        />
      </div>
    );
  }
);

SearchInput.displayName = 'SearchInput';
export { SearchInput };
