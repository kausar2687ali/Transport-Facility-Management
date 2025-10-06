import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddRideComponent } from './add-ride.component';
import { ReactiveFormsModule } from '@angular/forms';
import { RideService } from '../../service/ride-service';
import { Ride } from '../../model/ride.model';

class MockRideService {
  addRide(ride: Ride) {
  }
}

describe('AddRideComponent', () => {
  let component: AddRideComponent;
  let fixture: ComponentFixture<AddRideComponent>;
  let rideService: RideService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddRideComponent, ReactiveFormsModule],
      providers: [
        { provide: RideService, useClass: MockRideService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AddRideComponent);
    component = fixture.componentInstance;
    rideService = TestBed.inject(RideService);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize the form with default values', () => {
    const form = component.rideForm;
    expect(form).toBeDefined();
    expect(form.get('vehicleType')?.value).toBe('Car');
    expect(form.get('vacantSeats')?.value).toBe(1);
  });

  it('should mark form as invalid when required fields are empty', () => {
    component.rideForm.patchValue({
      ownerName: '',
      ownerEmployeeId: '',
      vehicleNo: '',
      time: '',
      pickupPoint: '',
      destination: ''
    });

    expect(component.rideForm.valid).toBeFalse();
  });

  it('should show error message when submitting invalid form', () => {
    component.submit();
    expect(component.message).toBe('Please fill all fields correctly.');
  });

  it('should call rideService.addRide with correct data when form is valid', () => {
    const rideServiceSpy = spyOn(rideService, 'addRide').and.callThrough();

    const validRide = {
      ownerName: 'John',
      ownerEmployeeId: 'E123',
      vehicleType: 'Car',
      vehicleNo: 'KA01AB1234',
      vacantSeats: 3,
      time: '2025-10-07T10:00',
      pickupPoint: 'Office',
      destination: 'Home'
    };

    component.rideForm.setValue(validRide);
    component.submit();

    expect(rideServiceSpy).toHaveBeenCalled();
    expect(component.message).toBe('Ride added successfully!');
  });

  it('should reset the form after successful submission', () => {
    const validRide = {
      ownerName: 'Alice',
      ownerEmployeeId: 'E456',
      vehicleType: 'Bike',
      vehicleNo: 'MH12XY7890',
      vacantSeats: 2,
      time: '2025-10-08T14:30',
      pickupPoint: 'Airport',
      destination: 'City Center'
    };

    component.rideForm.setValue(validRide);
    component.submit();

    expect(component.rideForm.get('ownerName')?.value).toBeNull();
    expect(component.rideForm.get('vehicleType')?.value).toBe('Car');
    expect(component.rideForm.get('vacantSeats')?.value).toBe(1);
  });

  it('should show error message when rideService.addRide throws error', () => {
    spyOn(rideService, 'addRide').and.throwError('Duplicate employee ID');

    const validRide = {
      ownerName: 'Bob',
      ownerEmployeeId: 'E999',
      vehicleType: 'Car',
      vehicleNo: 'DL01CD4321',
      vacantSeats: 2,
      time: '2025-10-09T09:00',
      pickupPoint: 'Station',
      destination: 'Mall'
    };

    component.rideForm.setValue(validRide);
    component.submit();

    expect(component.message).toBe('Duplicate employee ID');
  });
});
