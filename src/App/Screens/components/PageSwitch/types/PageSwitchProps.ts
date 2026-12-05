export interface PageSwitchProps {
  /** Подпись для навигации: чьи это страницы. */
  label: string;
  /** Текущая страница; `null` — листать нечего, табло гаснет. */
  page: number | null;
  pageCount: number;
  onPrev: () => void;
  onNext: () => void;
}
