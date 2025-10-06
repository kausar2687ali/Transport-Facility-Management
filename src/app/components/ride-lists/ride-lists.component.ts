import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms'
import { Ride } from '../../model/ride.model';
import { RideService } from '../../service/ride-service';
import { CommonModule} from '@angular/common';
@Component({
  selector: 'app-ride-lists',
  standalone:true,
  imports: [FormsModule,CommonModule],
  templateUrl: './ride-lists.component.html',
  styleUrl: './ride-lists.component.css'
})
export class RideListsComponent {
   rides: Ride[] = [];
  filterType: string = '';
  empId = '';
  message = '';

  constructor(private rideService: RideService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.rides = this.rideService.getAll();
  }

  book(rideId: string) {
    if (!this.empId) {
      this.message = 'Enter your Employee ID first!';
      return;
    }
    try {
      this.rideService.bookRide(rideId, this.empId);
      this.message = 'Ride booked successfully!';
      this.load();
    } catch (err: any) {
      this.message = err.message;
    }
  }

  get filteredRides() {
    if (!this.filterType) return this.rides;
    return this.rides.filter(r => r.vehicleType === this.filterType);
  }

}
