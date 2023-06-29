import { Injectable, NgZone } from '@angular/core';
import { BehaviorSubject, Observable, fromEvent, merge, takeUntil, tap, timer } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class InactivityService {

    private timeoutDelay = new BehaviorSubject<number>(5000); // so user can adjust logout delay ... 

    private events$: Observable<Event> = merge(
        fromEvent(window, 'click'),
        fromEvent(window, 'keydown'),
        fromEvent(window, 'wheel'),
        fromEvent(window, 'resize'),
        // fromEvent(window, 'mousemove'),
    ).pipe(
        tap((e) => {
            console.log("⭐ window event: ", e);
            this.resetTimer();
        })
    );

    public timer$: Observable<number> = timer(this.timeoutDelay.value);

    private isInactive = new BehaviorSubject<boolean>(false);
    public isInactive$ = this.isInactive.asObservable(); // use do display temp is logged out modal in ui ... 

    // 
    constructor(private ngZone: NgZone) {
        this.resetTimer(); // to run on service init ... 

        // ✨ TODO: sub to window:blur, if blur => set this.events$ to window:focus & increase timer ... 
        
    }

    private resetTimer() {
        console.log("re-setting timer")
        if(this.isInactive.value) this.isInactive.next(false);
        this.ngZone.runOutsideAngular(() => {
            this.timer$.pipe(
                takeUntil(this.events$),
                tap((_) => {
                    console.log("🟠 timer done, inactive", _);
                    this.ngZone.run(() => {
                        this.isInactive.next(true); // => && || kick to login page ... 
                    });
                })
            ).subscribe();
        });
    }

    // sudo login ... 
    public login() {
        this.resetTimer();
    }

    // method to .next the timeout delay ... need to test ... 
    public adjustTimeoutDelay(delay:number) {
        this.timeoutDelay.next(delay);
    }
}
