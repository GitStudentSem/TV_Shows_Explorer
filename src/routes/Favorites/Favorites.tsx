import { observer } from "mobx-react-lite";
import { CHANNEL_PATHS } from "~/app/routing/paths";
import { Loading } from "~/components/Loading/Loading";
import { LoginPrompt } from "~/components/LoginPrompt/LoginPrompt";
import { NoSignal } from "~/components/NoSignal/NoSignal";
import { OffAir } from "~/components/OffAir/OffAir";
import { ShowSlots } from "~/components/ShowSlots/ShowSlots";
import { Glyph } from "~/ui-kit/Glyph/Glyph";
import styles from "./Favorites.module.css";
import { usePresenter } from "./logic/usePresenter";

/** Канал избранного на экране: страница сериалов, загрузка, ошибка или пустой список. */
export const Favorites = observer(function Favorites() {
  const {
    isGuest,
    isLoading,
    isError,
    error,
    retry,
    isEmpty,
    hasShows,
    countText,
    shows,
  } = usePresenter();

  return (
    <section className={styles.panel} aria-labelledby="favorites-title">
      {isGuest && (
        <LoginPrompt
          title="Избранное доступно после входа"
          from={CHANNEL_PATHS.favorites}
        />
      )}
      {isLoading && <Loading />}
      {isError && <NoSignal error={error} onRetry={retry} />}
      {isEmpty && (
        <OffAir title="Пока пусто" role="status">
          <p>
            Нажмите <Glyph>✧</Glyph> на карточке сериала, и он появится здесь.
          </p>
        </OffAir>
      )}
      {hasShows && (
        <>
          <p className={styles.note}>{countText}</p>
          <ShowSlots shows={shows} />
        </>
      )}
    </section>
  );
});
