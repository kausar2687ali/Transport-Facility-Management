import { Routes } from '@angular/router';
import { AddRideComponent } from './components/add-ride/add-ride.component';
import { RideListsComponent } from './components/ride-lists/ride-lists.component';

export const routes: Routes = [
{ path:'', redirectTo:'rides',pathMatch:'full'},
{path:'add-ride',component:AddRideComponent},
{path:'rides',component:RideListsComponent}
];
