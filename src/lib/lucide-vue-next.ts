import { defineComponent, h } from 'vue';

function icon(symbol: string) {
  return defineComponent({
    name: `Icon${symbol.charCodeAt(0)}`,
    inheritAttrs: false,
    setup(_, { attrs }) {
      return () => h('span', { ...attrs, 'aria-hidden': 'true' }, symbol);
    }
  });
}

export const Menu = icon('☰');
export const X = icon('✕');
export const ArrowRight = icon('→');
export const Filter = icon('⚲');
export const ChevronLeft = icon('‹');
export const ChevronRight = icon('›');
export const CheckSquare = icon('☑');
export const Mail = icon('✉');
export const Send = icon('➤');
export const Eye = icon('◉');
export const EyeOff = icon('◌');
export const Edit2 = icon('✎');
export const Trash2 = icon('🗑');
export const Plus = icon('+');
export const Check = icon('✓');
