import { Component, DoCheck, OnChanges, SimpleChanges } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { MENU_LIST } from './store/top-nav-menu-items';
import { TABLE_DATA } from './store/table-data';
import { Observable, of } from 'rxjs';
// import { InactivityService } from './services/inactivity.service';


@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss']
})
export class AppComponent implements DoCheck, OnChanges {
    public navMenuItems: Array<MenuItem> = MENU_LIST;
    public tableData$: Observable<Array<any>> = of(TABLE_DATA);

    // public isInactive$ = this.inactivity.isInactive$;

    constructor(
        // private inactivity: InactivityService
    ) {}

    ngOnChanges(changes: SimpleChanges): void {
        console.log("🟢 app change detected")
    }

    ngDoCheck(): void {
        console.log("🟡 app change detected")
    }

    public move() {
        console.log("mouse move called ❇️❇️")
    }

    // public login() {
    //     this.inactivity.login();
    // }
}
