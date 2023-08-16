import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
    selector: 'view-one',
    templateUrl: './view-one.component.html',
    styleUrls: ['./view-one.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ViewOneComponent {

    public myString = 'HELLO UPPER CASE';

    public toLow(str: string): string {
        console.log("to low called ⁉️⁉️")
        return str.toLowerCase();
    }

    public returnTrue(x: any): boolean {
        console.log("return true called ⁉️⁉️")
        if (x) {
            return true;
        }
        return true;
    }

    public move() {
        console.log("mouse move called ❇️❇️")
    }
}
