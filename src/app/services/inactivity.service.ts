import { Injectable, NgZone } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { BehaviorSubject, Observable, fromEvent, map, merge, take, takeUntil, tap, timer } from 'rxjs';


@Injectable({
    providedIn: 'root'
})
export class InactivityService {

    private timeoutInterval: number = 1000; // 1 sec interval ... 
    private timeoutSeconds: number = 60; // 1 min to take ... 

    private events$: Observable<Event> = merge(
        fromEvent(window, 'click'),
        fromEvent(window, 'keydown'),
        fromEvent(window, 'wheel'),
        fromEvent(window, 'resize'),
        fromEvent(window, 'blur'),
        fromEvent(window, 'focus'),
    ).pipe(
        tap((e) => {
            // console.log("⭐ window user event: ", e);
            this.resetTimer();
        })
    );

    private timer$: Observable<number> = timer(0, this.timeoutInterval);

    private isInactive = new BehaviorSubject<boolean>(false);
    public isInactive$ = this.isInactive.asObservable(); // use do display temp is logged out modal in ui ... 


    constructor(private ngZone: NgZone, private titleService: Title) {
        this.resetTimer();
    }

    private resetTimer() {
        // console.log("::-> re-setting timer ");

        this.titleService.setTitle('🟢 ACTIVE');
        if(this.isInactive.value) {
            this.isInactive.next(false);
        }

        this.ngZone.runOutsideAngular(() => {
            this.timer$.pipe(
                takeUntil(this.events$),
                take(this.timeoutSeconds),
                map((count) => this.timeoutSeconds - ++count), // start @ 59 sec, end @ 0 sec ... 
                tap((secondsLeft) => {
                    // console.log("timer?", secondsLeft);
                    if(secondsLeft < 31 && secondsLeft !== 0) {
                        this.titleService.setTitle(`🟡 ${secondsLeft} to logout!`);
                        // TODO: show toast ? ... 
                    }
                    if(secondsLeft === 0) {
                        // test w/o ng NgZone.run
                        this.ngZone.run(() => {
                            this.isInactive.next(true); // => && || kick to login page ... 
                            this.titleService.setTitle('🟠 INACTIVE');
                        });
                    }
                })
            ).subscribe();
        });
    }

    public login() {
        this.resetTimer();
    }
}

