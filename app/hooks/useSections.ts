import { useEffect, useState } from "react";
import { getMenus, getMenu } from "@services";
import type { Menu, MenuSection } from "@appTypes";

// Extended type for sections with menu name
export type SectionWithMenu = MenuSection & { menuName: string };

export function useSections(token: string) {
  const [sections, setSections] = useState<SectionWithMenu[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchSections() {
      try {
        setLoading(true);
        setError(null);

        // Fetch all menus
        const menusResponse = await getMenus(token);
        
        // Extract menus from the API envelope
        const menusList: Menu[] = menusResponse.data.data || [];

        if (menusList.length === 0) {
          setSections([]);
          setLoading(false);
          return;
        }

        // Fetch each menu with sections
        const allSections: SectionWithMenu[] = [];
        
        for (const menu of menusList) {
          try {
            const menuDetail = await getMenu(token, menu.id);
            const fullMenu = menuDetail.data;
            
            if (fullMenu.sections && Array.isArray(fullMenu.sections)) {
              fullMenu.sections.forEach((section) => {
                allSections.push({
                  ...section,
                  menuName: menu.name,
                });
              });
            }
          } catch (err) {
            console.error('[useSections] Error fetching menu:', menu.id, err);
          }
        }

        setSections(allSections);
      } catch (err) {
        console.error("[useSections] Error:", err);
        setError(err instanceof Error ? err.message : "No se pudieron cargar las secciones");
        setSections([]);
      } finally {
        setLoading(false);
      }
    }

    if (token) {
      fetchSections();
    }
  }, [token]);

  return { sections, loading, error };
}
