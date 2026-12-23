import { observer } from "mobx-react-lite";
import { Loading } from "~/components/Loading/Loading";
import { FeatureFlagsSync } from "~/features/feature-flags";
import { BookingFlow } from "~/flows/booking/BookingFlow/BookingFlow";
import { Favorites } from "~/routes/Favorites/Favorites";
import { Login } from "~/routes/Login/Login";
import { Search } from "~/routes/Search/Search";
import { Settings } from "~/routes/Settings/Settings";
import { UpcomingShows } from "~/routes/UpcomingShows/UpcomingShows";
import { ControlPanel } from "./ControlPanel/ControlPanel";
import { Footer } from "./Footer/Footer";
import { Header } from "./Header/Header";
import { usePresenter } from "./logic/usePresenter";
import styles from "./Screens.module.css";
import { TvScreen } from "./TvScreen/TvScreen";

/**
 * Корпус телевизора и переключение каналов. Корпус и
 * кинескоп одни на все каналы, меняется только то, что внутри них: так
 * бегущая строка на экране переживает переключение канала.
 */
export const Screens = observer(function Screens() {
  const {
    isWarmingUp,
    isSearchOpen,
    isFavoritesOpen,
    isFavoritesLoading,
    isFavoritesVisible,
    isLoginOpen,
    isSettingsOpen,
    bookingRoute,
    bookingKey,
    isUpcomingShowsOpen,
    toggleFavorites,
    toggleSettings,
    toggleUpcomingShows,
  } = usePresenter();

  return (
    <main className={styles.tv}>
      <FeatureFlagsSync />
      <Header />
      <ControlPanel
        isFavoritesOpen={isFavoritesOpen}
        isLoginOpen={isLoginOpen}
        isSearchOpen={isSearchOpen}
        isSettingsOpen={isSettingsOpen}
      />
      <TvScreen>
        {isSearchOpen && <Search isWarmingUp={isWarmingUp} />}
        {isFavoritesLoading && <Loading />}
        {isFavoritesVisible && <Favorites />}
        {isLoginOpen && <Login />}
        {isSettingsOpen && <Settings />}
        {bookingRoute && <BookingFlow key={bookingKey} route={bookingRoute} />}
        {isUpcomingShowsOpen && <UpcomingShows />}
      </TvScreen>
      <Footer
        isSearchOpen={isSearchOpen}
        isFavoritesOpen={isFavoritesOpen}
        isSettingsOpen={isSettingsOpen}
        isUpcomingShowsOpen={isUpcomingShowsOpen}
        onToggleFavorites={toggleFavorites}
        onToggleSettings={toggleSettings}
        onToggleUpcomingShows={toggleUpcomingShows}
      />
    </main>
  );
});
