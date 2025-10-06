import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RideListsComponent } from './ride-lists.component';
import { RideService } from '../../service/ride-service';
import { Ride } from '../../model/ride.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { of } from 'rxjs';


class MockRideService {
  private rides: Ride[] = [
    {
      id: 'r1',
      vehicleType: 'Car',
       vehicleNo: 'KA01AB1234',
      pickupPoint: 'A',
      destination: 'B',
      time: new Date().toISOString(),
      vacantSeats: 2,
      ownerName: 'John',
      ownerEmployeeId: 'E100',
      bookedBy: []
    },
    {
      id: 'r2',
      vehicleType: 'Bike',
       vehicleNo: 'KA01AB1234',
      pickupPoint: 'X',
      destination: 'Y',
      time: new Date().toISOString(),
      vacantSeats: 1,
      ownerName: 'Jane',
      ownerEmployeeId: 'E101',
      bookedBy: []
    }
  ];

  getAll(): Ride[] {
    return this.rides;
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
  }
}

describe('RideListsComponent', () => {
  let component: RideListsComponent;
  let fixture: ComponentFixture<RideListsComponent>;
  let mockService: MockRideService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [],
      imports: [RideListsComponent, FormsModule, CommonModule],
      providers: [
        { provide: RideService, useClass: MockRideService }
      ]
    });

    fixture = TestBed.createComponent(RideListsComponent);
    component = fixture.componentInstance;
    mockService = TestBed.inject(RideService) as unknown as MockRideService;
    fixture.detectChanges(); 
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should load all rides on init', () => {
    expect(component.rides.length).toBe(2);
  });

  it('should filter rides by vehicle type', () => {
    component.filterType = 'Car';
    expect(component.filteredRides.length).toBe(1);
    expect(component.filteredRides[0].vehicleType).toBe('Car');
  });

  it('should not allow booking without employee ID', () => {
    component.empId = '';
    component.book('r1');
    expect(component.message).toBe('Enter your Employee ID first!');
  });

  it('should not allow booking own ride', () => {
    component.empId = 'E100'; 
    component.book('r1');
    expect(component.message).toBe('You cannot book your own ride.');
  });

  it('should successfully book a ride', () => {
    component.empId = 'E105';
    component.book('r1');
    expect(component.message).toBe('Ride booked successfully!');
    const ride = component.rides.find(r => r.id === 'r1');
    expect(ride?.bookedBy).toContain('E105');
  });

  it('should not allow booking if already booked', () => {
    component.empId = 'E200';
    component.book('r1'); 
    component.book('r1'); 
    expect(component.message).toBe('You already booked this ride.');
  });

  it('should not allow booking if no seats left', () => {
    const ride = component.rides.find(r => r.id === 'r2');
    if (ride) ride.vacantSeats = 0;
    component.empId = 'E300';
    component.book('r2');
    expect(component.message).toBe('No seats left!');
  });
});
