import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RideService } from '../../service/ride-service';
import { Ride } from '../../model/ride.model';

@Component({
  selector: 'app-add-ride',
  standalone:true,
  imports: [ReactiveFormsModule],
  templateUrl: './add-ride.component.html',
  styleUrl: './add-ride.component.css'
})
export class AddRideComponent {
 
 rideForm: FormGroup;
  message = '';

  constructor(private fb: FormBuilder, private rideService: RideService) {
    this.rideForm = this.fb.group({
      ownerName: ['', Validators.required],
      ownerEmployeeId: ['', Validators.required],
      vehicleType: ['Car', Validators.required],
      vehicleNo: ['', Validators.required],
      vacantSeats: [1, [Validators.required, Validators.min(1)]],
      time: ['', Validators.required],
      pickupPoint: ['', Validators.required],
      destination: ['', Validators.required]
    });
  }

  submit() {
    if (this.rideForm.invalid) {
      this.rideForm.markAllAsTouched();
      this.message = 'Please fill all fields correctly.';
      return;
    }

    const form = this.rideForm.value;
    const ride: Ride = {
      id: Date.now().toString(),
      ownerName: form.ownerName,
      ownerEmployeeId: form.ownerEmployeeId,
      vehicleType: form.vehicleType,
      vehicleNo: form.vehicleNo,
      vacantSeats: form.vacantSeats,
      time: form.time,
      pickupPoint: form.pickupPoint,
      destination: form.destination,
      bookedBy: []
    };

    try {
      this.rideService.addRide(ride);
      this.message = 'Ride added successfully!';
      this.rideForm.reset({
        vehicleType: 'Car',
        vacantSeats: 1
      });
    } catch (err: any) {
      this.message = err.message;
    }
  }

}
