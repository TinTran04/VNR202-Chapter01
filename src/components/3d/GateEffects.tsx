import type { ChapterNumber } from '../../stores/useGameStore';

export const gatePresets: Record<ChapterNumber, {
  title: string;
  subtitle: string;
  primary: string;
  secondary: string;
  danger: string;
  fog: string;
}> = {
  1: {
    title: 'Khe Nứt Thuộc Địa',
    subtitle: 'Thuộc địa - mâu thuẫn - khủng hoảng',
    primary: '#f6c453',
    secondary: '#66d9ff',
    danger: '#fb5b45',
    fog: '#07111f',
  },
  2: {
    title: 'Hải Trình 1911',
    subtitle: 'Nhà Rồng - phương Tây - 1920',
    primary: '#f6c453',
    secondary: '#66d9ff',
    danger: '#fb5b45',
    fog: '#061827',
  },
  3: {
    title: 'Mạng Truyền Bá',
    subtitle: 'Báo chí - lý luận - tổ chức',
    primary: '#f6c453',
    secondary: '#a78bfa',
    danger: '#fb5b45',
    fog: '#10091f',
  },
  4: {
    title: 'Nút Hợp Nhất 1930',
    subtitle: 'Ba luồng - một lối - Cương lĩnh',
    primary: '#f6c453',
    secondary: '#dc2626',
    danger: '#fb5b45',
    fog: '#160909',
  },
  5: {
    title: 'Thời Cơ Tháng Tám',
    subtitle: 'Việt Minh - Tổng khởi nghĩa - Độc lập',
    primary: '#ffe8a3',
    secondary: '#ffffff',
    danger: '#fb5b45',
    fog: '#10120b',
  },
};
