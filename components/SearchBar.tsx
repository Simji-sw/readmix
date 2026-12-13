"use client";

import { useState } from "react";

export default function SearchBar() {
  const [keyword, setKeyword] = useState("");

  const handleSearch = () => {
    console.log(keyword);
  };

  return (
    <div className="flex w-full items-center gap-2 rounded-lg border px-4 py-2">
      <input
        placeholder="검색어를 입력해주세요."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        className="flex-1 outline-none"
      />
      <button className="text-sm font-medium" onClick={handleSearch}>
        검색
      </button>
    </div>
  );
}

{
  /*

"use client";

import { useState } from "react";

interface SearchBarProps {
  placeholder?: string;
  onSearch: (keyword: string) => void;
}

export default function SearchBar({
  placeholder = "검색어를 입력해주세요.",
  onSearch,
}: SearchBarProps) {
  const [keyword, setKeyword] = useState("");

  const handleSearch = () => {
    const trimmedKeyword = keyword.trim();

    if (!trimmedKeyword) return;

    onSearch(trimmedKeyword);
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="flex w-full items-center gap-2 rounded-lg border px-4 py-2">
      <input
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="flex-1 outline-none"
      />

      <button
        type="button"
        onClick={handleSearch}
        className="text-sm font-medium"
      >
        검색
      </button>
    </div>
  );
}

  */
}
