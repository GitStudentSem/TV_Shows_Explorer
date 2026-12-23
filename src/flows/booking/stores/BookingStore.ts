import { makeAutoObservable, observableRef } from "mobx";
import type { BookingOptions } from "~/lib/api";

interface BookingSelection {
  hallId: string | null;
  sessionId: string | null;
  seatId: string | null;
  requestId: string | null;
}

const EMPTY_SELECTION: BookingSelection = {
  hallId: null,
  sessionId: null,
  seatId: null,
  requestId: null,
};

class BookingStore {
  options: BookingOptions | null = null;
  selection = EMPTY_SELECTION;
  pendingRequestId: string | null = null;

  constructor() {
    makeAutoObservable(this, {
      options: observableRef,
      selection: observableRef,
    });
  }

  get halls() {
    return (
      this.options?.halls.filter(
        ({ sessions, seats }) =>
          sessions.length > 0 && seats.some(({ available }) => available),
      ) ?? []
    );
  }

  get hall() {
    return this.halls.find(({ id }) => id === this.selection.hallId);
  }

  get session() {
    return this.hall?.sessions.find(
      ({ id }) => id === this.selection.sessionId,
    );
  }

  get seat() {
    return this.hall?.seats.find(
      ({ id, available }) => available && id === this.selection.seatId,
    );
  }

  setOptions(options: BookingOptions) {
    this.options = options;
  }

  setSelection(selection: BookingSelection) {
    this.selection = selection;
  }

  setPendingRequestId(requestId: string | null) {
    this.pendingRequestId = requestId;
  }

  clear() {
    this.options = null;
    this.selection = EMPTY_SELECTION;
    this.pendingRequestId = null;
  }
}

export const bookingStore = new BookingStore();
