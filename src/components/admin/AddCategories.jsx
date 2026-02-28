import { useEffect, useState } from "react";

export function AddCategories({ options = [], value, setValue, placeholder, allowNew = true }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(()=> {
    // sync input with external value (so clicking an option shows it)
    if (!value) setQuery("");
    else setQuery(value);
  }, [value]);

  const filtered = options.filter((opt) =>
    opt.toLowerCase().startsWith((query || "").toLowerCase())
  );

  return (
    <div className="relative w-full">
      <input
        type="text"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setValue(""); // clear selection while typing
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        placeholder={placeholder}
        className="outline-none p-3 w-full border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-400"
      />
      {open && (
        <ul className="absolute bg-white border border-gray-200 rounded-lg mt-1 w-full max-h-44 overflow-y-auto z-50">
          {allowNew && query && (
            <li
              className="p-2 cursor-pointer hover:bg-gray-100 text-blue-600"
              onClick={() => {
                setValue(query);
                setQuery(query);
                setOpen(false);
              }}
            >
              ➕ Create "{query}"
            </li>
          )}
          {filtered.length > 0 ? (
            filtered.map((opt, i) => (
              <li
                key={i}
                className="p-2 cursor-pointer hover:bg-gray-100"
                onClick={() => {
                  setValue(opt);
                  setQuery(opt);
                  setOpen(false);
                }}
              >
                {opt}
              </li>
            ))
          ) : (
            <li className="p-2 text-gray-400">No matches</li>
          )}
        </ul>
      )}
    </div>
  );
}