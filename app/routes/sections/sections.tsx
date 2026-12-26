import { Button, Input, InputGroup, Select, Switch } from "@components/catalyst";
import { SearchIcon } from "@components";
import { useState } from "react";
import { useOutletContext } from "react-router";
import { useSections } from "@hooks";
import type { SectionWithMenu } from "@hooks";
import type { DashboardContext } from "@layouts/dashboard-layout";

export default function SectionsPage() {
  const { token } = useOutletContext<DashboardContext>();
  const { sections, loading, error } = useSections(token);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMenu, setSelectedMenu] = useState("all");
  const [visibilityFilter, setVisibilityFilter] = useState<"all" | "visible" | "hidden">("all");
  const [sortBy, setSortBy] = useState("name-asc");

  // Extract unique menus from sections
  const menus = [
    { id: "all", name: "Todos los menús" },
    ...Array.from(new Set(sections.map((s: SectionWithMenu) => s.menuName)))
      .filter(Boolean)
      .map((name) => ({ id: name, name })),
  ];

  // Filter and sort sections
  const filteredSections = sections
    .filter((section: SectionWithMenu) => {
      // Search filter
      if (searchQuery && !section.name.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      // Menu filter
      if (selectedMenu !== "all" && section.menuName !== selectedMenu) {
        return false;
      }
      // Visibility filter
      if (visibilityFilter === "visible" && !section.isVisible) return false;
      if (visibilityFilter === "hidden" && section.isVisible) return false;
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "name-asc":
          return a.name.localeCompare(b.name);
        case "name-desc":
          return b.name.localeCompare(a.name);
        case "products-desc":
          return (b.items?.length || 0) - (a.items?.length || 0);
        case "products-asc":
          return (a.items?.length || 0) - (b.items?.length || 0);
        // Views sorting would need analytics data
        default:
          return 0;
      }
    });

  const sectionCount = sections.length;

  return (
    <div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-[28px] font-semibold text-black dark:text-white">Secciones</h1>
          <span className="flex h-6 items-center rounded-full bg-zinc-100 px-2.5 text-sm font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
            {sectionCount} Secciones
          </span>
        </div>
        <Button color="dark">+ Crear Sección</Button>
      </div>

      <div className="mt-6 rounded-lg border border-zinc-950/10 bg-white p-6 dark:border-white/10 dark:bg-zinc-900">
        <div className="flex items-center gap-3">
          <InputGroup className="flex-[1.5]">
            <SearchIcon />
            <Input
              type="search"
              placeholder="Buscar secciones..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </InputGroup>
          <Select value={selectedMenu} onChange={(e) => setSelectedMenu(e.target.value)} className="flex-1">
            {menus.map((menu) => (
              <option key={menu.id} value={menu.id}>
                {menu.name}
              </option>
            ))}
          </Select>
          <Button
            color={visibilityFilter === "all" ? "dark" : "white"}
            onClick={() => setVisibilityFilter("all")}
          >
            Todas
          </Button>
          <Button
            color={visibilityFilter === "visible" ? "dark" : "white"}
            onClick={() => setVisibilityFilter("visible")}
          >
            Visibles
          </Button>
          <Button
            color={visibilityFilter === "hidden" ? "dark" : "white"}
            onClick={() => setVisibilityFilter("hidden")}
          >
            Ocultas
          </Button>
          <Select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="flex-1">
            <option value="name-asc">Nombre (A-Z)</option>
            <option value="name-desc">Nombre (Z-A)</option>
            <option value="products-desc">Productos (Más a menos)</option>
            <option value="products-asc">Productos (Menos a más)</option>
            <option value="views-desc">Vistas (Más a menos)</option>
            <option value="views-asc">Vistas (Menos a más)</option>
          </Select>
        </div>
      </div>

      <div className="mt-4">
        <button className="text-sm text-blue-600 hover:underline dark:text-blue-400">
          Seleccionar todo
        </button>
      </div>

      {loading && (
        <div className="mt-6 text-center text-zinc-600 dark:text-zinc-400">
          Cargando secciones...
        </div>
      )}

      {error && (
        <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200">
          Error: {error}
        </div>
      )}

      {!loading && !error && filteredSections.length === 0 && (
        <div className="mt-6 text-center text-zinc-600 dark:text-zinc-400">
          No se encontraron secciones
        </div>
      )}

      {!loading && !error && filteredSections.length > 0 && (
        <div className="mt-6 grid grid-cols-3 gap-4">
          {filteredSections.map((section: SectionWithMenu) => (
            <div
              key={section.id}
              className="rounded-lg border border-zinc-950/10 bg-white p-4 dark:border-white/10 dark:bg-zinc-900"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{section.layout.iconEmoji || "📄"}</span>
                  <h3 className="font-semibold text-black dark:text-white">{section.name}</h3>
                </div>
                <Switch checked={section.isVisible} onChange={() => {}} />
              </div>

              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                {section.description || "Sin descripción"}
              </p>

              <div className="mt-3 relative inline-block">
                <input
                  type="color"
                  value={section.layout.backgroundColor}
                  className="h-10 w-16 cursor-pointer rounded border border-zinc-950/10"
                />
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm font-semibold text-zinc-800">
                  Aa
                </span>
              </div>

              <div className="mt-3 flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                <span>📋</span>
                <span>{section.menuName}</span>
              </div>

              <div className="mt-3 flex items-center justify-between text-sm">
                <div className="flex items-center gap-1 text-zinc-600 dark:text-zinc-400">
                  <span>🍽️</span>
                  <span>{section.items?.length || 0} productos</span>
                </div>
                <div className="flex items-center gap-1 text-zinc-600 dark:text-zinc-400">
                  <span>👁️</span>
                  <span>0</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
