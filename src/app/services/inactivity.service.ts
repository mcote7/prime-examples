import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, fromEvent, merge, takeUntil, tap, timer } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class InactivityService {

    private timeoutDelay = new BehaviorSubject<number>(2222);

    private events$: Observable<Event> = merge(
        fromEvent(window, 'click'),
        fromEvent(window, 'keydown'),
        // fromEvent(window, 'mousemove'),
        fromEvent(window, 'wheel'),
        fromEvent(window, 'resize'),
    ).pipe(
        tap((e) => {
            console.log("window event: ", e);
            this.resetTimer();
        })
    );

    public timer$: Observable<number> = timer(this.timeoutDelay.getValue()); // may be able to show countdown ... 

    private isInactive = new BehaviorSubject<boolean>(false);
    public isInactive$ = this.isInactive.asObservable(); // use do display is logout in ui ... 

    constructor() {
        this.resetTimer();
    }

    private resetTimer() {
        console.log("resetting timer")
        this.isInactive.next(false);
        this.timer$.pipe(
            takeUntil(this.events$),
            tap((v) => {
                console.log("timer done", v);
                this.isInactive.next(true);
                // *** navigate to login page ... 
            })
        ).subscribe();
    }

    public login() {
        this.resetTimer();
    }

    // method to .next the timeout delay ... 
}
