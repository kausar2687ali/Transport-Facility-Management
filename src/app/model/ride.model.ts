export type VehicleType = 'Bike' | 'Car';

export interface Ride {
  id: string;
  ownerEmployeeId: string;
  ownerName: string;
  vehicleType: VehicleType;
  vehicleNo: string;
  vacantSeats: number;
  time: string;
  pickupPoint: string;
  destination: string;
  bookedBy: string[];
}