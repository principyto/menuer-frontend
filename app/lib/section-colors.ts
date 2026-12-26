export const SECTION_COLORS = ['#FFBABA','#BAE0FF','#BAFFBA','#FFE0BA','#E0BAFF','#FFFFBA','#FFBAE0','#BAFFFF'];
export const getSectionColor = (index: number) => SECTION_COLORS[index % SECTION_COLORS.length];
