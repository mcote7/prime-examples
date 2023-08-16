import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { MenubarModule } from 'primeng/menubar';
import { InputTextModule } from 'primeng/inputtext';
import { DividerModule } from 'primeng/divider';
import { TableModule } from 'primeng/table';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { ViewOneComponent } from './components/view-one/view-one.component';
import { ViewTwoComponent } from './components/view-two/view-two.component';


const PrimeImports: Array<any> = [
    MenubarModule,
    InputTextModule,
    DividerModule,
    TableModule,
    DialogModule,
    ButtonModule,
];

@NgModule({
    declarations: [
        AppComponent,
        ViewOneComponent,
        ViewTwoComponent
    ],
    imports: [
        BrowserModule,
        BrowserAnimationsModule,
        AppRoutingModule,
        ...PrimeImports
    ],
    providers: [],
    bootstrap: [AppComponent]
})
export class AppModule { }
