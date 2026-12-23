import { observer } from "mobx-react-lite";
import { Loading } from "~/components/Loading/Loading";
import { LoginPrompt } from "~/components/LoginPrompt/LoginPrompt";
import { usePresenter } from "./logic/usePresenter";

export const UpcomingShows = observer(function UpcomingShows() {
  const { isLoading, isGuest, loginReturnTo } = usePresenter();

  if (isLoading) return <Loading />;
  if (isGuest) {
    return (
      <LoginPrompt
        title="Войдите, чтобы посмотреть предстоящие шоу"
        from={loginReturnTo}
      />
    );
  }

  return (
    <section aria-labelledby="upcoming-shows-title">
      <h2 id="upcoming-shows-title">Предстоящие шоу</h2>
    </section>
  );
});
