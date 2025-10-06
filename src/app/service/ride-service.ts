import { Injectable } from '@angular/core';
import { Ride } from '../model/ride.model';

@Injectable({
  providedIn: 'root'
})
export class RideService {
  private STORAGE_KEY = 'rides_data';
  private rides: Ride[] = [];

  constructor() {
    this.load();
  }

  private save() {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.rides));
  }

  private load() {
    const data = localStorage.getItem(this.STORAGE_KEY);
    this.rides = data ? JSON.parse(data) : [];
  }

  getAll(): Ride[] {
    return this.rides;
  }

  addRide(ride: Ride) {
    if (this.rides.some(r => r.ownerEmployeeId === ride.ownerEmployeeId)) {
      throw new Error('Employee ID already used for another ride!');
    }
    this.rides.push(ride);
    this.save();
  }

  bookRide(rideId: string, empId: string) {
    const ride = this.rides.find(r => r.id === rideId);
    if (!ride) throw new Error('Ride not found');
    if (ride.ownerEmployeeId === empId)
      throw new Error('You cannot book your own ride.');
    if (ride.bookedBy.includes(empId))
      throw new Error('You already booked this ride.');
    if (ride.vacantSeats <= 0)
      throw new Error('No seats left!');
    ride.bookedBy.push(empId);
    ride.vacantSeats--;
    this.save();
  }
}