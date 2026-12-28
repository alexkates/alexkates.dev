"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";
import { Input } from "./ui/input";

type Props = {
  placeholder: string;
};

function Search({ placeholder }: Props) {
  const { replace } = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleSearch = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (term) {
      params.set("query", term);
    } else {
      params.delete("query");
    }

    replace(`${pathname}?${params.toString()}`);
  }, 300);

  return (
    <Input
      name="query"
      aria-label="Search blog posts"
      placeholder={placeholder}
      onChange={(event) => handleSearch(event.target.value)}
      defaultValue={searchParams.get("query")?.toString()}
      autoComplete="off"
      spellCheck={false}
      className="min-w-0 flex-1 rounded bg-background shadow-none"
    />
  );
}

export default Search;
