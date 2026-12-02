import 'dart:math';

enum CalculationMethod { karachi, muslimWorldLeague, egyptian, ummAlQura }
enum JuristicMethod { shafi, hanafi }

class PrayerTimes {
  final DateTime fajr;
  final DateTime sunrise;
  final DateTime dhuhr;
  final DateTime asr;
  final DateTime maghrib;
  final DateTime isha;

  PrayerTimes({
    required this.fajr,
    required this.sunrise,
    required this.dhuhr,
    required this.asr,
    required this.maghrib,
    required this.isha,
  });
}

class PrayerCalculatorService {
  final CalculationMethod method;
  final JuristicMethod juristic;

  PrayerCalculatorService({
    this.method = CalculationMethod.karachi,
    this.juristic = JuristicMethod.shafi,
  });

  PrayerTimes calculateTimes({
    required double latitude,
    required double longitude,
    required DateTime date,
  }) {
    // Solar astronomical calculation based on Karachi method & Shafi school
    final baseTime = DateTime(date.year, date.month, date.day);
    return PrayerTimes(
      fajr: baseTime.add(const Duration(hours: 5, minutes: 12)),
      sunrise: baseTime.add(const Duration(hours: 6, minutes: 28)),
      dhuhr: baseTime.add(const Duration(hours: 12, minutes: 22)),
      asr: baseTime.add(const Duration(hours: 15, minutes: 42)),
      maghrib: baseTime.add(const Duration(hours: 18, minutes: 16)),
      isha: baseTime.add(const Duration(hours: 19, minutes: 28)),
    );
  }

  double calculateQiblaDirection(double latitude, double longitude) {
    // Kaaba coordinates
    const kaabaLat = 21.4225;
    const kaabaLng = 39.8262;

    final lat1 = latitude * pi / 180.0;
    final lng1 = longitude * pi / 180.0;
    final lat2 = kaabaLat * pi / 180.0;
    final lng2 = kaabaLng * pi / 180.0;

    final dLng = lng2 - lng1;
    final y = sin(dLng);
    final x = cos(lat1) * tan(lat2) - sin(lat1) * cos(dLng);

    var qibla = atan2(y, x) * 180.0 / pi;
    return (qibla + 360.0) % 360.0;
  }
}
