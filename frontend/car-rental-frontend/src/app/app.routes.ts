  import { Routes } from '@angular/router';

  import { Home } from './pages/home/home';
  import { Cars } from './pages/cars/cars';
  import { CarDetails } from './pages/car-details/car-details';
  import { Login } from './pages/login/login';
  import { Register } from './pages/register/register';
  import { HowItWorks } from './pages/how-it-works/how-it-works';
  import { About } from './pages/about/about';
  import { Contact } from './pages/contact/contact';
  import { CustomerDashboard } from './pages/customer-dashboard/customer-dashboard';
  import { OwnerDashboard } from './pages/owner-dashboard/owner-dashboard';
  import { Booking } from './pages/booking/booking';
  import { Profile } from './pages/profile/profile';
  import { AdminDashboard } from './pages/admin-dashboard/admin-dashboard';
  import { AddCar } from './pages/add-car/add-car';
  import { EditCar } from './pages/edit-car/edit-car';

  export const routes: Routes = [
    { path: '', component: Home },
  { path: 'cars', component: Cars },
  { path: 'cars/:id', component: CarDetails },
    { path: 'login', component: Login },
    { path: 'register', component: Register },
    { path: 'how-it-works', component: HowItWorks },
    { path: 'about', component: About },
    { path: 'contact', component: Contact },
    { path: 'customer-dashboard', component: CustomerDashboard },
    { path: 'owner-dashboard', component: OwnerDashboard },
    { path: 'booking', component: Booking },
    { path: 'profile', component: Profile },
    { path: 'admin-dashboard', component: AdminDashboard },
    { path: 'add-car', component: AddCar },
    { path: 'edit-car/:id', component: EditCar }
  ];