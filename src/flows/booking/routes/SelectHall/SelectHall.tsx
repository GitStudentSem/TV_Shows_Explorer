import { Loading } from "~/components/Loading/Loading";
import { NoSignal } from "~/components/NoSignal/NoSignal";
import { OffAir } from "~/components/OffAir/OffAir";
import { TvButton } from "~/ui-kit/TvButton/TvButton";
import { usePresenter } from "./logic/usePresenter";
import type { SelectHallProps } from "./types/SelectHallProps";

export function SelectHall(props: SelectHallProps) {
  const {
    isLoading,
    unavailableTitle,
    error,
    showName,
    returnToCatalog,
    retry,
  } = usePresenter(props);

  if (isLoading) return <Loading />;
  if (unavailableTitle) {
    return (
      <OffAir title={unavailableTitle} role="status">
        <TvButton onClick={returnToCatalog}>К каталогу</TvButton>
      </OffAir>
    );
  }
  if (error) return <NoSignal error={error} onRetry={retry} />;

  return (
    <section aria-labelledby="select-hall-title">
      <h2 id="select-hall-title">Выбор зала</h2>
      <p>{showName}</p>
    </section>
  );
}
