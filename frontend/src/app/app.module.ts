import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router'; // ✅ Import RouterModule
import { AppRoutingModule } from './app-routing.module'; // ✅ Import AppRoutingModule
import { FormsModule } from '@angular/forms';
import { HttpClientModule, provideHttpClient, withFetch } from '@angular/common/http';

// Import Components
import { AppComponent } from './app.component';
import { IndexComponent } from './components/index/index.component';
import { UserComponent } from './components/user/user.component';
import { ProfileComponent } from './components/profile/profile.component';
import { SearchComponent } from './components/search/search.component';
import { NavbarComponent } from './components/navbar/navbar.component';

@NgModule({
  declarations: [
    AppComponent,
    IndexComponent,
    UserComponent,
    ProfileComponent,
    SearchComponent,
    NavbarComponent
  ],
  imports: [
    BrowserModule,
    RouterModule, // ✅ Ensure RouterModule is imported
    AppRoutingModule, // ✅ Ensure AppRoutingModule is imported
    FormsModule,
    HttpClientModule
  ],
  providers: [provideHttpClient(withFetch())],
  bootstrap: [AppComponent] // ✅ Ensure AppComponent is bootstrapped
})
export class AppModule { }
