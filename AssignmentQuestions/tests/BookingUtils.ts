// booking.utils.ts

// Enum for booking status
export enum BookingStatus {
  CONFIRMED = 'confirmed',
  PENDING = 'pending',
  CANCELLED = 'cancelled'
}

// Interface describing the booking payload
export interface BookingPayload {
  name: string;
  email: string;
  phone: string;
  ticketCount: number;
  status: BookingStatus;
  createdAt: string;
}

// Function to build a booking payload
export function buildBookingPayload(
  name: string,
  email: string,
  phone: string,
  ticketCount: number,
  status: BookingStatus
): BookingPayload {
  return {
    name,
    email,
    phone,
    ticketCount,
    status,
    createdAt: new Date().toISOString()
  };
}

// Function to check if a booking is confirmed
export function isConfirmed(payload: BookingPayload): boolean {
  return payload.status === BookingStatus.CONFIRMED;
}