import { TestBed } from '@angular/core/testing';
import { RideService } from './ride-service';
import { Ride } from '../model/ride.model';

describe('RideService', () => {
  let service: RideService;

  const mockStorage: Record<string, string> = {};

  beforeEach(() => {
    spyOn(localStorage, 'getItem').and.callFake((key: string) => mockStorage[key] || null);
    spyOn(localStorage, 'setItem').and.callFake((key: string, value: string) => {
      mockStorage[key] = value;
    });

    TestBed.configureTestingModule({});
    service = TestBed.inject(RideService);

    mockStorage['rides_data'] = JSON.stringify([]);
    service['load']();
  });

  const createRide = (id: string, empId: string, vacantSeats: number = 2): Ride => ({
    id,
    ownerName: 'User',
    ownerEmployeeId: empId,
    vehicleType: 'Car',
    vehicleNo: 'KA01XX1234',
    pickupPoint: 'A',
    destination: 'B',
    time: new Date().toISOString(),
    vacantSeats,
    bookedBy: []
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return an empty list if no rides', () => {
    expect(service.getAll()).toEqual([]);
  });

  it('should add a ride successfully', () => {
    const ride = createRide('r1', 'E101');
    service.addRide(ride);
    expect(service.getAll().length).toBe(1);
    expect(service.getAll()[0]).toEqual(ride);
  });

  it('should not allow duplicate ownerEmployeeId', () => {
    const ride1 = createRide('r1', 'E101');
    const ride2 = createRide('r2', 'E101');

    service.addRide(ride1);
    expect(() => service.addRide(ride2)).toThrowError('Employee ID already used for another ride!');
  });

  it('should throw error if ride not found during booking', () => {
    expect(() => service.bookRide('invalid_id', 'E999')).toThrowError('Ride not found');
  });

  it('should throw error if user tries to book their own ride', () => {
    const ride = createRide('r1', 'E101');
    service.addRide(ride);
    expect(() => service.bookRide('r1', 'E101')).toThrowError('You cannot book your own ride.');
  });

  it('should throw error if already booked', () => {
    const ride = createRide('r1', 'E101');
    ride.bookedBy.push('E200');
    ride.vacantSeats = 1;
    service.addRide(ride);

    expect(() => service.bookRide('r1', 'E200')).toThrowError('You already booked this ride.');
  });

  it('should throw error if no seats left', () => {
    const ride = createRide('r1', 'E101', 0); 
    service.addRide(ride);

    expect(() => service.bookRide('r1', 'E300')).toThrowError('No seats left!');
  });

  it('should book ride successfully', () => {
    const ride = createRide('r1', 'E101', 2);
    service.addRide(ride);
    service.bookRide('r1', 'E201');

    const updatedRide = service.getAll()[0];
    expect(updatedRide.bookedBy).toContain('E201');
    expect(updatedRide.vacantSeats).toBe(1);
  });
});
