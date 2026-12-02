import 'dart:typed_data';

class EscPosPrinterService {
  Future<bool> connectToPrinter(String macAddress) async {
    // Bluetooth SPP socket connection
    return true;
  }

  Uint8List generateReceiptBytes({
    required String storeName,
    required String invoiceNo,
    required List<Map<String, dynamic>> items,
    required double subtotal,
    required double tax,
    required double total,
  }) {
    final List<int> bytes = [];

    // ESC/POS Init
    bytes.addAll([0x1B, 0x40]);

    // Center Align
    bytes.addAll([0x1B, 0x61, 0x01]);
    bytes.addAll(storeName.codeUnits);
    bytes.add(0x0A);

    // Left Align
    bytes.addAll([0x1B, 0x61, 0x00]);
    bytes.addAll('Invoice: $invoiceNo\n'.codeUnits);
    bytes.addAll('--------------------------------\n'.codeUnits);

    for (final item in items) {
      final name = item['name'].toString().padRight(20);
      final price = item['total'].toString().padLeft(12);
      bytes.addAll('$name$price\n'.codeUnits);
    }

    bytes.addAll('--------------------------------\n'.codeUnits);
    bytes.addAll('TOTAL: $total\n'.codeUnits);

    // Paper Cut
    bytes.addAll([0x1D, 0x56, 0x41, 0x10]);

    return Uint8List.fromList(bytes);
  }
}
