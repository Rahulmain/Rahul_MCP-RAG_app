import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http'; // ADD THIS
import { FormsModule } from '@angular/forms'; // ADD THIS

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { RahulAIComponent } from './rahul-ai/rahul-ai.component';

@NgModule({
  declarations: [
    AppComponent,
    RahulAIComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule, // ADD THIS
    FormsModule       // ADD THIS
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
