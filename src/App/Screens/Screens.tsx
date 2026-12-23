import { observer } from "mobx-react-lite";
import { ControlPanel } from "./ControlPanel/ControlPanel";
import { Loading } from "./components/Loading/Loading";
import { LoginForm } from "./components/LoginForm/LoginForm";
import { FavoritesScreen } from "./FavoritesScreen/FavoritesScreen";
import { FeatureFlagsSync } from "./FeatureFlagsSync/FeatureFlagsSync";
import { Footer } from "./Footer/Footer";
import { Header } from "./Header/Header";
import { usePresenter } from "./logic/usePresenter";
import styles from "./Screens.module.css";
import { SearchScreen } from "./SearchScreen/SearchScreen";
import { SettingsScreen } from "./SettingsScreen/SettingsScreen";
import { TvScreen } from "./TvScreen/TvScreen";

/**
 * Корпус телевизора и переключение каналов. Корпус и
 * кинескоп одни на все каналы, меняется только то, что внутри них: так
 * бегущая строка на экране переживает переключение канала.
 */
export const Screens = observer(function Screens() {
  const {
    isWarmingUp,
    loginPath,
    isSearchOpen,
    isFavoritesOpen,
    isFavoritesLoading,
    isFavoritesVisible,
    isLoginOpen,
    isSettingsOpen,
    toggleFavorites,
    toggleSettings,
  } = usePresenter();

  return (
    <main className={styles.tv}>
      <FeatureFlagsSync />
      <Header loginPath={loginPath} />
      <ControlPanel
        isFavoritesOpen={isFavoritesOpen}
        isLoginOpen={isLoginOpen}
        isSearchOpen={isSearchOpen}
        isSettingsOpen={isSettingsOpen}
      />
      <TvScreen>
        {isSearchOpen && <SearchScreen isWarmingUp={isWarmingUp} />}
        {isFavoritesLoading && <Loading />}
        {isFavoritesVisible && <FavoritesScreen />}
        {isLoginOpen && <LoginForm />}
        {isSettingsOpen && <SettingsScreen />}
      </TvScreen>
      <Footer
        isSearchOpen={isSearchOpen}
        isFavoritesOpen={isFavoritesOpen}
        isSettingsOpen={isSettingsOpen}
        onToggleFavorites={toggleFavorites}
        onToggleSettings={toggleSettings}
      />
    </main>
  );
});
