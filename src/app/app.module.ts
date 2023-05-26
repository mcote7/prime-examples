import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { MenubarModule } from 'primeng/menubar';
import { InputTextModule } from 'primeng/inputtext';
import { DividerModule } from 'primeng/divider';
import { TableModule } from 'primeng/table';

const PrimeImports: Array<any> = [
    MenubarModule,
    InputTextModule,
    DividerModule,
    TableModule,
];

@NgModule({
    declarations: [
        AppComponent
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
