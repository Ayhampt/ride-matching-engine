import haversineDistance from "haversine-distance";
export async function calculateDistanceInKm(source, destination) {
  source = { lat: source.latitude, lng: source.longitude };
  destination = { lat: destination.latitude, lng: destination.longitude };
  const distanceInMeters = haversineDistance(source, destination);
  const distanceInKm = distanceInMeters / 1000;
  return distanceInKm;
}
